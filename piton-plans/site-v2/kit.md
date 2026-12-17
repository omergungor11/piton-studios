# site-v2 kit: iç sayfa ajanları için kısa rehber

Canlı örnek: `pnpm dev` → `/tr/v2-kit` (yalnız dev; prod 404, noindex, sitemap ve menüde yok).
Her parça orada gerçek veriyle duruyor; kodu `src/app/[locale]/v2-kit/page.tsx`. Ekran görüntüleri: `shots/kit/`.

## 1. Sayfayı yeni kabuğa almak

```tsx
// src/app/[locale]/<sayfa>/page.tsx (sunucu)
const NAMESPACES = ['common', 'works'] as const;      // 'common' şart; 'v2' otomatik eklenir
return (
  <NextIntlClientProvider messages={pickMessages(messages, NAMESPACES)}>
    <PageShell bare>
      <StatementHero ... />
      <Surface tone="light" enter="sheet" label={t('nav.services')}>...</Surface>
      <ClosingBlock ... />
    </PageShell>
  </NextIntlClientProvider>
);
```

- `PageShell` (`@/components/page-shell`) props'u değişmedi: `{ children, immersive?, bare? }`.
  - **`bare`** = dönüştürülmüş sayfa. Gövde `main.v2-main` olur ve eski `.page-main` kutusu (1200px, 120px üst boşluk) kalkar.
  - `bare` verilmezse gövde `main.v2-legacy.page-main` olur: eski sayfa olduğu gibi okunur.
  - `immersive` alt çerçeve çubuğunu gizler.
- Başlık, menü, footer ve çerçeve çubuğu kabukta hazır; sayfaya nav veya footer koymayın.
- **`pickMessages` artık `common` istenince `v2`yi de ekler.** Kabuğun ve kit'in metinleri `v2.*` altında.
- `useTranslations` kullanan parçalar (aşağıda ✱) `NextIntlClientProvider` içinde olmalı, gerekiyorsa `v2`yi de içermeli. `common` istediğiniz sürece ikisi de sağlanır.
- `@/i18n/navigation` Link'i kanonik kimlikle kullanın (`{ pathname: '/projects/[slug]', params: { slug } }`).

## 2. Token'lar (`src/styles/v2/tokens.css`, hepsi `.v2` altında, `--v2-` önekli)

| Grup | Değerler |
|---|---|
| Renk | `--v2-night #0a0a0a`, `--v2-night-2 #151515`, `--v2-paper #f7f6f4`, `--v2-white`, `--v2-ink #121212`, `--v2-red #c4202f` (sayfa başına en fazla bir vurgu) |
| Yüzeye bağlı renk | `--v2-bg`, `--v2-fg`, `--v2-fg-muted`, `--v2-fg-faint`, `--v2-line`, `--v2-raise`. **Bileşen CSS'inde bunları kullanın**, sabit renk yazmayın; açık/koyu yüzeye göre kendiliğinden döner. |
| Yazı | `--v2-font-display` (Outfit; /ru'da Onest), `--v2-font-body` (Inter) |
| Ölçek | `--v2-t-label 12` · `small 14` · `body` · `lead` · `title` · `heading` · `display` · `display-lg` · `giant` (/ru'da display ve display-lg bir kademe küçük) |
| Harf aralığı | `--v2-track-display -0.04em`, `heading`, `title`, `label 0.08em` |
| Yerleşim | `--v2-inset` (20px, 1441px üstünde 40px) · `--v2-gutter` · `--v2-section-y` · `--v2-header-clear` · `--v2-frame-h` · `--v2-radius-sheet` · `--v2-radius-media` · `--v2-measure 62ch` |
| Hareket | `--v2-ease-out (0.22,1,0.36,1)`, `--v2-ease-in-out (0.76,0,0.24,1)`, `--v2-dur-fast/med/slow` |

Yardımcı sınıflar (`base.css`):

- kapsayıcı: `.v2-container`
- metin: `.v2-label`, `.v2-muted`, `.v2-display`, `.v2-heading`, `.v2-title`, `.v2-lead`, `.v2-prose`
- düğme ve bağlantı: `.v2-button` (`--ghost`), `.v2-link`
- erişilebilirlik: `.v2-visually-hidden`

`.v2-main` içinde `h1–h4` kendiliğinden Outfit 400 olur.

## 3. Parçalar (`@/components/v2/<dosya>`)

**Surface** (`surface`): tam genişlik koyu/açık yüzey; her bölüm bunun içinde.

- Props: `{ tone?: 'dark'|'light', as?, label?, enter?: 'none'|'sheet', flush?, ...HTMLAttributes }`
- `label` alt çerçeve çubuğuna bölüm adı ve numarası olarak yazılır. Görünür, çevrilmiş bir ad verin.
- `enter="sheet"`: yuvarlak üst kenarla önceki yüzeyin üstüne kayar (CSS scroll-timeline).
- `flush`: iç boşluk yok; sabitlenen parçalar için.

```tsx
<Surface tone="light" enter="sheet" label={t('menu.services')}>…</Surface>
```

**StatementHero** (`statement-hero`): sayfa açılışı, koyu.

- Props: `{ title, as='h1', kicker?, meta?, size?: 'lg'|'md', media?, label?, children? }`
- `children` sağ alttaki kısa metin olur.

```tsx
<StatementHero kicker={t('kicker')} title={t('title')} size="md">{t('lead')}</StatementHero>
```

**SplitHeading** (`split-heading`): kelime kelime açılan başlık.

- Props: `{ as='h2', text? | segments?, size?: 'display-lg'|'display'|'heading'|'title', hero?, delay?, id? }`
- `muted(text)` yardımcısı soluk bir segment üretir.
- Ekranın üstündeki başlıklarda `hero` kullanın.

```tsx
<SplitHeading size="display" segments={[{ text: t('h1') + ' ' }, muted(t('h2'))]} />
```

**CounterList** ✱ (`counter-list`, client): sıralı liste. Solda yapışkan dev sayaç, aktif satır açılır.

- `CounterItem = { id, title, body?, meta?, aside? }`; props `{ items, headingLevel='h3', label? }`
- **Yalnız gerçek bir sıra için kullanın** (süreç adımları, hizmet sırası).
- Metin her zaman DOM'da kalır; 899px altında tüm satırlar açık ve sayaç gizlidir.
- Hizmet görseli için `aside: <PricingArt slug={s.slug} label={…} />` (`@/components/pricing-art`). `SERVICE_ART` client modülü olduğu için sunucudan doğrudan erişilemez.

```tsx
<CounterList items={steps.map((s) => ({ id: s.id, title: s.title, body: <p>{s.text}</p> }))} />
```

**CardStack** (`card-stack`, client): yapışkan kart yığını.

- Props: `{ children, label? }`; her çocuk bir kart olur.
- Üst ofset 14px adımla artar. Arkadaki kartlar 0.96, sonra 0.92 ölçeğe iner; gelen kart 0.94'ten 1'e büyür.
- Hareket azaltmada dönüşüm yok.

**ProjectPanel** (`project-panel`): anasayfa ürün kartı; başlık, künye, özet, bağlantı, masaüstü ve telefon görüntüsü.

- Props: `{ title, meta?, summary, href? | url?, linkLabel, previews?, kind?, kindLang?, headingAs?, tone? }`
- CardStack'in içinde ya da tek başına kullanılır.

```tsx
<CardStack label={t('projects')}>{works.map((w) => <ProjectPanel key={w.slug} … />)}</CardStack>
```

**ProjectThumb** (`project-thumb`, sunucu uyumlu): 16:9 (`variant="mobile"` ile 430:928) görsel.

- Props: `{ title, src?, kind?, kindLang?, variant?, alt='', sizes?, priority? }`
- `src` yoksa tasarlanmış boş durum çıkar: tipografik kapak (kategori, işaret, büyük başlık). 68 projenin 14'ünde ekran görüntüsü yok.
- Varsayılan dekoratiftir (`aria-hidden`); başlık zaten yanında görünüyorsa `alt` vermeyin.

**workKind** (`work-kind`): `workKind(works, work)` → `{ text, lang? }`.

- `works.<slug>.kind` yalnız 16 projede çevrili; diğerlerinde data.ts'teki İngilizce metin döner ve `lang: 'en'` gelir.
- Bunu `kindLang`'e verin. Verilmezse Türkçe büyük harf kuralı "AUTOMATION"ı "AUTOMATİON" yapar.

**Lens** ✱ (`lens`, client): gri ekran görüntüsü üstünde imleci izleyen renkli büyüteç.

- Props: `{ src, alt, title?, titleAs='h2', zoom=1.7, size=0.38, aspect?, priority? }`
- Boştayken yavaş gezinir; dokunmatikte sürüklenir; hareket azaltmada sabit kalır.

```tsx
<Lens src={w.previews.desktop} alt={`${title}: ana sayfa`} title={title} />
```

**DeviceMorph** ✱ (`device-morph`, client): sabitlenen bölüm (280svh). Kaydırma masaüstü penceresini telefona daraltır, sayaç 1440'tan 390 px'e iner.

- Props: `{ desktop, mobile, name, children? }`; `children` soldaki metin.
- `previews.desktop` **ve** `previews.mobile` ikisi de olan projede kullanın.
- `Surface tone="light" flush` içine koyun.
- Hareket azaltmada iki görüntü yan yana durur.

**LayerStack** ✱ (`layer-stack`, client): ekran görüntüsü + metin katmanları, kaydırmayla 3B açılır (240svh).

- Props: `{ image, imageAlt, layers: { title, text }[], children? }`
- 899px altında ve hareket azaltmada düz liste.
- **Katman başlık ve metinleri doğrulanmış içerikten gelir**: `works.<slug>.caseStudy.highlights` ya da yeni i18n anahtarları, 3 dilde.
- Kit sayfasındaki "Arayüz / İş mantığı / Altyapı" başlıkları sabit Türkçe bir örnektir, kopyalamayın.

**ClosingBlock** ✱ (`closing-block`): sayfa sonu.

- Props: `{ next?: { href, title, label?, kind?, kindLang?, image? }, title?, text?, tone='light' }`
- İçerik: iletişim başlığı, açıklama, "Projeyi konuşalım" (`/contact`) ve WhatsApp düğmesi. `next` verilirse yanda "Sıradaki" bağlantısı görüntüsüyle çıkar.
- Metinler varsayılan olarak `v2.kit.*`'ten gelir; sayfaya özel `title`/`text` verilebilir.

Kabuk iç parçaları (sayfada kullanmayın): `v2-shell`, `header`, `menu`, `frame-bar`, `footer`, `language-switch`, `legacy-home-only`.
Yardımcılar:

- `scroll-frame.ts`:
  - `onScrollFrame(cb)`: tek rAF'li kaydırma döngüsü; dönen fonksiyonla abonelik kapatılır
  - `clamp01`, `easeInOut`
  - `useMediaQuery`, `REDUCED_MOTION`
- `contact.ts`: `WHATSAPP_URL`, `PHONE_HREF`, `SOCIAL_LINKS`
- `icons.tsx`: `MarkIcon`, `ArrowIcon`, `PlusIcon`, `WhatsAppIcon`, `PhoneIcon`

## 4. Yerleşim kuralları

- Sayfa = üst üste tam genişlik `Surface`'ler. Koyu ve açık sırayla değişir, ikinciden itibaren `enter="sheet"`.
- Başlık ve çerçeve çubuğu rengini altındaki yüzeyden alır (`data-v2-surface`). Yüzey dışında renkli tam genişlik blok açmayın; açacaksanız `data-v2-surface="dark|light"` verin.
- İçerik soldan hizalı; satır uzunluğu `--v2-measure`; kenar boşluğu `--v2-gutter`.
- Sağ üst köşe nav'a ait (~520px yüksek sütun). Hero metni oraya taşmamalı; StatementHero içeriği alta yaslar, kendi hero bloğunuz da öyle yapmalı.
- Numara (01, 02…) yalnız gerçek bir sıra için. Kırmızı en fazla tek vurgu; başlıkta tek kelime renklendirmeyin.
- Sayfa başına en fazla bir sabitlenen parça (DeviceMorph veya LayerStack). Proje detayı istisna: üçü de onaylı.
- Kaydırmaya bağlı her şey yalnız transform/opacity ile ve `onScrollFrame` üzerinden; React state'i kare başına güncellenmez.
- SEO: metadata, JSON-LD, URL ve SSS cevaplarının DOM'da durması değişmez. Gizlenen metin `hidden` alır, koşullu render edilmez.

## 5. Yap / yapma

| Yap | Yapma |
|---|---|
| `PageShell bare` + `Surface`'ler | `.page-main` ya da eski `page-shell` sınıflarına yaslanmak |
| Yeni görünür metni `messages/{tr,en,ru}.json` → `v2.<sayfa>.*`, ardından `pnpm content:check` | Sabit Türkçe metin, uydurma rakam/müşteri |
| Renkte `--v2-fg`, `--v2-line`… | `#fff`, `#000`, globals.css değişkenleri (`--ink`, `--muted`) |
| `workKind()` + `kindLang` | `works(\`${slug}.kind\`)` (16 projede var, gerisinde MISSING_MESSAGE) |
| Hizmet görseli için `PricingArt` | Sunucuda `SERVICE_ART[slug]` |
| `home-v2/` yalnız okumak | `home-v2/runtime` ya da three.js'i iç sayfaya almak |
| 390px'te ve hareket azaltmada bakmak | `cursor: none` (eski globals), özel imleç, SnakeScroll |
