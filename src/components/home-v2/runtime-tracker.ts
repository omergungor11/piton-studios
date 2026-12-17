/**
 * /v2 dev-only prototip: the draft's runtime (./runtime) is written as page-lifetime singletons: it adds window/document
 * listeners, rAF loops, timers, observers, WebGL contexts and audio without ever removing them. On a client-side
 * navigation away from /v2 the page stays alive, so those must be undone. This tracker wraps the browser APIs
 * before the runtime is imported, records what is created while it is installed and undoes all of it.
 *
 * It records everything created while installed (not only the runtime's own calls): that is fine for a dev-only route,
 * where nothing else of the site is running. Not covered here: Lenis, ScrollTrigger and gsap's timeline (boot.ts `shutdown`).
 */
import { gsap } from 'gsap';

type Listener = EventListenerOrEventListenerObject;
type ListenerRecord = { target: EventTarget; type: string; listener: Listener; options?: boolean | AddEventListenerOptions };
type Disconnectable = { disconnect(): void };

const isElementInsideHv2 = (target: EventTarget) =>
  target instanceof Node && target !== document && target !== document.documentElement && target !== document.body;

function sameCapture(a?: boolean | AddEventListenerOptions, b?: boolean | AddEventListenerOptions) {
  const cap = (o?: boolean | AddEventListenerOptions) => (typeof o === 'boolean' ? o : !!o?.capture);
  return cap(a) === cap(b);
}

export function installRuntimeTracker(): () => void {
  const undo: Array<() => void> = [];
  const win = window as unknown as Record<string, unknown>;

  // ---- timers and animation frames ----
  const timeouts = new Set<number>();
  const intervals = new Set<number>();
  const frames = new Set<number>();
  const idles = new Set<number>();
  const { setTimeout: st, clearTimeout: ct, setInterval: si, clearInterval: ci, requestAnimationFrame: raf, cancelAnimationFrame: caf } = window;
  const ric = window.requestIdleCallback?.bind(window);
  const cic = window.cancelIdleCallback?.bind(window);

  window.setTimeout = ((handler: TimerHandler, timeout?: number, ...args: unknown[]) => {
    if (typeof handler !== 'function') return st(handler, timeout, ...args);
    const id: number = st(() => {
      timeouts.delete(id);
      handler(...args);
    }, timeout);
    timeouts.add(id);
    return id;
  }) as typeof window.setTimeout;
  window.clearTimeout = ((id?: number) => {
    if (id !== undefined) timeouts.delete(id);
    ct(id);
  }) as typeof window.clearTimeout;
  window.setInterval = ((handler: TimerHandler, timeout?: number, ...args: unknown[]) => {
    const id = si(handler, timeout, ...args);
    intervals.add(id);
    return id;
  }) as typeof window.setInterval;
  window.clearInterval = ((id?: number) => {
    if (id !== undefined) intervals.delete(id);
    ci(id);
  }) as typeof window.clearInterval;
  window.requestAnimationFrame = (callback: FrameRequestCallback) => {
    const id: number = raf((time) => {
      frames.delete(id);
      callback(time);
    });
    frames.add(id);
    return id;
  };
  window.cancelAnimationFrame = (id: number) => {
    frames.delete(id);
    caf(id);
  };
  if (ric && cic) {
    window.requestIdleCallback = (callback: IdleRequestCallback, options?: IdleRequestOptions) => {
      const id: number = ric((deadline) => {
        idles.delete(id);
        callback(deadline);
      }, options);
      idles.add(id);
      return id;
    };
    window.cancelIdleCallback = (id: number) => {
      idles.delete(id);
      cic(id);
    };
  }
  undo.push(() => {
    timeouts.forEach((id) => ct(id));
    intervals.forEach((id) => ci(id));
    frames.forEach((id) => caf(id));
    if (cic) idles.forEach((id) => cic(id));
    window.setTimeout = st;
    window.clearTimeout = ct;
    window.setInterval = si;
    window.clearInterval = ci;
    window.requestAnimationFrame = raf;
    window.cancelAnimationFrame = caf;
    if (ric && cic) {
      window.requestIdleCallback = ric;
      window.cancelIdleCallback = cic;
    }
  });

  // ---- listeners on window, document, <html>, <body>, MediaQueryList, visualViewport ... (elements inside .hv2 go with the DOM) ----
  const records: ListenerRecord[] = [];
  const proto = EventTarget.prototype;
  const add = proto.addEventListener;
  const remove = proto.removeEventListener;
  proto.addEventListener = function (this: EventTarget, type: string, listener: Listener | null, options?: boolean | AddEventListenerOptions) {
    if (listener && !isElementInsideHv2(this)) records.push({ target: this, type, listener, options });
    return add.call(this, type, listener, options);
  };
  proto.removeEventListener = function (this: EventTarget, type: string, listener: Listener | null, options?: boolean | AddEventListenerOptions) {
    const i = records.findIndex((r) => r.target === this && r.type === type && r.listener === listener && sameCapture(r.options, options));
    if (i >= 0) records.splice(i, 1);
    return remove.call(this, type, listener, options);
  };
  undo.push(() => {
    proto.addEventListener = add;
    proto.removeEventListener = remove;
    records.forEach((r) => remove.call(r.target, r.type, r.listener, r.options));
    records.length = 0;
  });

  // ---- observers ----
  const observers = new Set<Disconnectable>();
  for (const name of ['ResizeObserver', 'IntersectionObserver', 'MutationObserver'] as const) {
    const Original = window[name] as unknown as new (...args: never[]) => Disconnectable;
    class Tracked extends Original {
      constructor(...args: never[]) {
        super(...args);
        observers.add(this);
      }
    }
    win[name] = Tracked;
    undo.push(() => {
      win[name] = Original;
    });
  }
  undo.push(() => {
    observers.forEach((o) => o.disconnect());
    observers.clear();
  });

  // ---- WebGL contexts ----
  const contexts = new Set<WebGLRenderingContext | WebGL2RenderingContext>();
  const getContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, ...args: unknown[]) {
    const ctx = (getContext as (...a: unknown[]) => unknown).apply(this, args);
    if (ctx instanceof WebGLRenderingContext || (typeof WebGL2RenderingContext !== 'undefined' && ctx instanceof WebGL2RenderingContext)) contexts.add(ctx);
    return ctx;
  } as typeof HTMLCanvasElement.prototype.getContext;
  undo.push(() => {
    HTMLCanvasElement.prototype.getContext = getContext;
    contexts.forEach((ctx) => ctx.getExtension('WEBGL_lose_context')?.loseContext());
    contexts.clear();
  });

  // ---- audio: <audio> elements, AudioContext, microphone streams ----
  const audios = new Set<HTMLAudioElement>();
  const OriginalAudio = window.Audio;
  win.Audio = class extends OriginalAudio {
    constructor(src?: string) {
      super(src);
      audios.add(this);
    }
  };
  const audioContexts = new Set<AudioContext>();
  const ctxKeys = ['AudioContext', 'webkitAudioContext'] as const;
  for (const key of ctxKeys) {
    const Original = win[key] as (new (...args: never[]) => AudioContext) | undefined;
    if (!Original) continue;
    win[key] = class extends Original {
      constructor(...args: never[]) {
        super(...args);
        audioContexts.add(this);
      }
    };
    undo.push(() => {
      win[key] = Original;
    });
  }
  const streams = new Set<MediaStream>();
  const media = navigator.mediaDevices as MediaDevices | undefined;
  const getUserMedia: MediaDevices['getUserMedia'] | undefined = media?.getUserMedia ? media.getUserMedia.bind(media) : undefined;
  if (media && getUserMedia) {
    media.getUserMedia = async (constraints?: MediaStreamConstraints) => {
      const stream = await getUserMedia(constraints);
      streams.add(stream);
      return stream;
    };
  }
  undo.push(() => {
    win.Audio = OriginalAudio;
    audios.forEach((audio) => {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    });
    audios.clear();
    audioContexts.forEach((ctx) => {
      if (ctx.state !== 'closed') void ctx.close().catch(() => undefined);
    });
    audioContexts.clear();
    streams.forEach((stream) => stream.getTracks().forEach((track) => track.stop()));
    streams.clear();
    if (media && getUserMedia) delete (media as { getUserMedia?: unknown }).getUserMedia;
  });

  // ---- gsap ticker callbacks (Lenis is driven from here) ----
  const tickers = new Set<gsap.TickerCallback>();
  const tickerAdd = gsap.ticker.add.bind(gsap.ticker);
  gsap.ticker.add = ((callback: gsap.TickerCallback, ...rest: [boolean?, boolean?]) => {
    tickers.add(callback);
    return tickerAdd(callback, ...rest);
  }) as typeof gsap.ticker.add;
  undo.push(() => {
    tickers.forEach((cb) => gsap.ticker.remove(cb));
    tickers.clear();
    gsap.ticker.add = tickerAdd as typeof gsap.ticker.add;
  });

  // Undo in reverse order of installation: timers last, so cleanups above can still schedule nothing new.
  return () => {
    for (const fn of undo.reverse()) {
      try {
        fn();
      } catch (error) {
        console.error('[home-v2] cleanup step failed:', error);
      }
    }
    undo.length = 0;
  };
}
