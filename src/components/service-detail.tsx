import '@/styles/v2/pages/services.css';

import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/components/navigation/intent-link';
import { type Service, SERVICES } from '@/lib/data';
import PageShell from '@/components/page-shell';
import ServicePartners from '@/components/v2-services/partners';
import RelatedSolutions, { type RelatedSolution } from '@/components/related-solutions';
import { SERVICE_FLOWS } from '@/components/service-visuals/flows';
import Surface, { type SurfaceTone } from '@/components/v2/surface';
import StatementHero from '@/components/v2/statement-hero';
import SplitHeading from '@/components/v2/split-heading';
import CounterList from '@/components/v2/counter-list';
import CardStack from '@/components/v2/card-stack';
import ProjectPanel from '@/components/v2/project-panel';
import ClosingBlock from '@/components/v2/closing-block';
import { ArrowIcon, WhatsAppIcon } from '@/components/v2/icons';
import { workKind } from '@/components/v2/work-kind';
import ServiceStage from '@/components/v2-services/service-stage';
import ServiceFlowV2 from '@/components/v2-services/flow';
import { worksForService } from '@/components/v2-services/works-for-service';

type ServiceVisual = { alt: string; flow: { title: string; caption: string; nodes: Record<string, string> } };

interface Props {
  service: Service;
  relatedSolutions?: RelatedSolution[];
}

const WP_PHONE = '905439500750';
const WP_EMAIL = 'hi@pitonstudios.com';

export default async function ServiceDetail({ service, relatedSolutions = [] }: Props) {
  const [t, ts, tv, tx, tw, tc] = await Promise.all([
    getTranslations('serviceDetail'),
    getTranslations('servicesList'),
    getTranslations('serviceVisuals'),
    getTranslations('v2Services'),
    getTranslations('works'),
    getTranslations('common'),
  ]);

  const slug = service.slug;
  const title = ts(`${slug}.title`);
  const longDesc = ts(`${slug}.longDesc`);
  const wpUrl = `https://wa.me/${WP_PHONE}?text=${encodeURIComponent(t('ctaWpText', { title }))}`;
  const emailUrl = `mailto:${WP_EMAIL}?subject=${encodeURIComponent(t('ctaEmailSubject', { title }))}&body=${encodeURIComponent(t('ctaEmailBody', { title }))}`;

  const features = ts.raw(`${slug}.features`) as { title: string; desc: string }[];
  const process = ts.raw(`${slug}.process`) as { step: string; title: string; desc: string }[];
  const faq = ts.raw(`${slug}.faq`) as { q: string; a: string }[];
  const stats = ts.raw(`${slug}.stats`) as { value: string; label: string }[];
  const whyUsItems = t.raw('whyUsItems') as string[];

  const visual = tv.has(slug) ? (tv.raw(slug) as ServiceVisual) : null;
  const flowDef = visual ? SERVICE_FLOWS[slug] : undefined;
  const works = worksForService(slug);
  const relatedServices = service.relatedServices
    .map((id) => SERVICES.find((s) => s.slug === id))
    .filter((s): s is Service => s !== undefined);
  const nextService = SERVICES[(SERVICES.findIndex((s) => s.slug === slug) + 1) % SERVICES.length];

  // Hero koyu; sonraki yüzeyler sırayla açık/koyu döner (atlanan bölüm ritmi bozmaz).
  const present = [
    features.length > 0 || service.tools.length > 0 ? 'scope' : '',
    flowDef && visual ? 'flow' : '',
    process.length > 0 ? 'process' : '',
    works.length > 0 ? 'works' : '',
    'faq',
  ].filter(Boolean);
  const toneOf = (key: string): SurfaceTone => (present.indexOf(key) % 2 === 0 ? 'light' : 'dark');

  const sections: ReactNode[] = [];

  if (features.length > 0 || service.tools.length > 0) {
    sections.push(
      <Surface key="scope" tone={toneOf('scope')} enter="sheet" label={tx('detail.scope')}>
        <div className="v2-services__split">
          <SplitHeading text={tx('detail.scope')} size="heading" />
          <ul className="v2-services__features">
            {features.map((feature) => (
              <li key={feature.title}>
                <h3 className="v2-title">{feature.title}</h3>
                <p className="v2-muted">{feature.desc}</p>
              </li>
            ))}
          </ul>
        </div>
        {service.tools.length > 0 && (
          <div className="v2-services__tools">
            <h3 className="v2-label v2-muted">{tx('detail.tools')}</h3>
            <ul>
              {service.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
        )}
      </Surface>
    );
  }

  if (flowDef && visual) {
    sections.push(
      <Surface key="flow" tone={toneOf('flow')} enter="sheet" label={t('flowLabel')}>
        <SplitHeading text={visual.flow.title} size="heading" />
        <p className="v2-lead v2-muted v2-services__caption">{visual.flow.caption}</p>
        <ServiceFlowV2 def={flowDef} nodes={visual.flow.nodes} />
      </Surface>
    );
  }

  if (process.length > 0) {
    sections.push(
      <Surface key="process" tone={toneOf('process')} enter="sheet" label={t('howWeWork')}>
        <SplitHeading text={t('howWeWork')} size="display" className="v2-services__heading" />
        <CounterList
          label={t('howWeWork')}
          items={process.map((step) => ({
            id: step.step,
            title: step.title,
            body: <p className="v2-services__desc">{step.desc}</p>,
          }))}
        />
        {whyUsItems.length > 0 && (
          <div className="v2-services__why">
            <h3 className="v2-label v2-muted">{tx('detail.whyUs')}</h3>
            <ul>
              {whyUsItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </Surface>
    );
  }

  if (works.length > 0) {
    const worksTone = toneOf('works');
    sections.push(
      <Surface key="works" tone={worksTone} enter="sheet" label={tx('detail.works')}>
        <SplitHeading text={tx('detail.works')} size="display" className="v2-services__heading" />
        <CardStack label={tx('detail.works')}>
          {works.map((work) => {
            const kind = workKind(tw, work);
            return (
              <ProjectPanel
                key={work.slug}
                title={tw(`${work.slug}.title`)}
                meta={`${kind.text} · ${work.year}`}
                kind={kind.text}
                kindLang={kind.lang}
                summary={tw(`${work.slug}.summary`)}
                href={{ pathname: '/projects/[slug]', params: { slug: work.slug } }}
                linkLabel={tx('detail.worksLink')}
                previews={work.previews}
                tone={worksTone === 'dark' ? 'light' : 'dark'}
              />
            );
          })}
        </CardStack>
      </Surface>
    );
  }

  const tailTone = toneOf('faq');
  sections.push(
    <Surface key="faq" tone={tailTone} enter="sheet" label={t('commonQuestions')}>
      {faq.length > 0 && (
        <div className="v2-services__split">
          <SplitHeading text={t('commonQuestions')} size="heading" />
          <div className="v2-services__faq">
            {faq.map((item) => (
              <details key={item.q}>
                <summary>
                  <span>{item.q}</span>
                  <span className="v2-services__faq-mark" aria-hidden="true" />
                </summary>
                <p className="v2-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      )}
      {(slug === 'google-ads' || slug === 'seo-geo') && (
        <div className="v2-services__partners">
          <ServicePartners filter={slug === 'google-ads' ? ['google', 'meta'] : ['google']} />
        </div>
      )}
      {relatedServices.length > 0 && (
        <div className="v2-services__related">
          <h2 className="v2-title">{t('youMightNeed')}</h2>
          <ul>
            {relatedServices.map((rel) => (
              <li key={rel.slug}>
                <Link href={{ pathname: '/services/[slug]', params: { slug: rel.slug } }} className="v2-services__related-link">
                  <span className="v2-services__related-title">
                    {ts(`${rel.slug}.title`)} <ArrowIcon />
                  </span>
                  <span className="v2-muted">{ts(`${rel.slug}.desc`)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <RelatedSolutions items={relatedSolutions} />
    </Surface>
  );

  return (
    <PageShell bare>
      <StatementHero kicker={tc('services')} title={title} size="md" label={title} meta={<p>{longDesc}</p>}>
        <a href={wpUrl} target="_blank" rel="noopener noreferrer" className="v2-button">
          <WhatsAppIcon /> {t('ctaWhatsappBtn')}
        </a>
        <a href={emailUrl} className="v2-button v2-button--ghost">
          {t('ctaEmailBtn')}
        </a>
      </StatementHero>

      <Surface tone="dark" className="v2-services__intro" label={tx('detail.glance')}>
        <div className="v2-services__intro-grid">
          {visual ? <ServiceStage slug={slug} label={visual.alt} /> : null}
          {stats.length > 0 && (
            <dl className="v2-services__stats">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="v2-muted">{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </Surface>

      {sections}

      <ClosingBlock
        tone={tailTone === 'dark' ? 'light' : 'dark'}
        title={t('ctaTitle')}
        text={t('ctaSub')}
        next={{
          href: { pathname: '/services/[slug]', params: { slug: nextService.slug } },
          title: ts(`${nextService.slug}.title`),
          label: tx('detail.next'),
        }}
      />
    </PageShell>
  );
}
