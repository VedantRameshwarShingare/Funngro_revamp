import Card from './Card';
import FaqAccordion from './FaqAccordion';
import PageHero from './PageHero';
import Section from './Section';
import Seo from './Seo';

function Icon({ path }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6">
      <path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export default function PageTemplate({
  seo,
  hero,
  sections,
  trustedCompanies,
  faqItems,
  cta,
}) {
  return (
    <>
      <Seo title={seo.title} description={seo.description} />
      <PageHero {...hero} />

      {sections.stats ? (
        <Section
          eyebrow={sections.stats.eyebrow}
          title={sections.stats.title}
          description={sections.stats.description}
        >
          <div className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-4">
            {sections.stats.items.map((item) => (
              <Card
                key={item.title}
                title={item.title}
                description={item.description}
                icon={<Icon path={item.icon} />}
              />
            ))}
          </div>
        </Section>
      ) : null}

      {sections.benefits ? (
        <Section
          id={sections.benefits.eyebrow === 'Services' ? 'services' : undefined}
          eyebrow={sections.benefits.eyebrow}
          title={sections.benefits.title}
          description={sections.benefits.description}
        >
          <div className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-4">
            {sections.benefits.items.map((item) => (
              <Card
                key={item.title}
                title={item.title}
                description={item.description}
                icon={<Icon path={item.icon} />}
              />
            ))}
          </div>
        </Section>
      ) : null}

      {sections.categories ? (
        <Section
          id="categories"
          eyebrow={sections.categories.eyebrow}
          title={sections.categories.title}
          description={sections.categories.description}
        >
          <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {sections.categories.items.map((item) => (
              <Card
                key={item.title}
                title={item.title}
                description={item.description}
                meta={item.meta}
                icon={<Icon path={item.icon} />}
              />
            ))}
          </div>
        </Section>
      ) : null}

      {sections.examples ? (
        <Section
          eyebrow={sections.examples.eyebrow}
          title={sections.examples.title}
          description={sections.examples.description}
        >
          <div className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-4">
            {sections.examples.items.map((item) => (
              <Card
                key={item.title}
                title={item.title}
                description={item.description}
                meta={item.price}
                icon={<Icon path={item.icon} />}
              >
                <div className="pt-2">
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                    {item.timeline}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </Section>
      ) : null}

      {sections.process ? (
        <Section
          eyebrow={sections.process.eyebrow}
          title={sections.process.title}
          description={sections.process.description}
        >
          <div className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-4">
            {sections.process.items.map((item, index) => (
              <Card
                key={item.title}
                title={item.title}
                description={item.description}
                meta={`Step ${index + 1}`}
                icon={<Icon path={item.icon} />}
              />
            ))}
          </div>
        </Section>
      ) : null}

      <Section
        eyebrow={sections.testimonials.eyebrow}
        title={sections.testimonials.title}
        description={sections.testimonials.description}
      >
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
          {sections.testimonials.items.map((item) => (
            <Card key={item.name} title={item.name} description={item.quote} meta={item.role}>
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{item.company}</p>
            </Card>
          ))}
        </div>
      </Section>

      {trustedCompanies ? (
        <Section
          eyebrow={trustedCompanies.eyebrow}
          title={trustedCompanies.title}
          description={trustedCompanies.description}
        >
          <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {trustedCompanies.items.map((item) => (
              <div
                key={item}
                className="surface-card flex min-h-20 items-center justify-center rounded-[24px] px-4 py-4 text-center font-display text-base font-semibold tracking-wide text-slate-200 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/30 hover:text-white sm:min-h-24 sm:rounded-[28px] sm:px-6 sm:py-5 sm:text-lg"
              >
                {item}
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      {faqItems ? (
        <Section
          eyebrow="FAQ"
          title="Questions, answered"
          description="Everything you need before getting started."
        >
          <FaqAccordion items={faqItems} />
        </Section>
      ) : null}

      <Section id="cta">
        <div className="relative overflow-hidden rounded-[28px] border border-emerald-400/20 bg-[linear-gradient(135deg,rgba(16,185,129,0.24),rgba(8,47,73,0.58)_28%,rgba(15,23,42,0.96)_58%,rgba(2,6,23,0.99))] p-5 shadow-[0_30px_120px_rgba(16,185,129,0.12)] sm:rounded-[36px] sm:p-10 lg:p-12">
          <div className="absolute -right-10 top-0 h-40 w-40 rounded-full bg-sky-300/10 blur-3xl" />
          <div className="absolute left-10 top-0 h-24 w-32 rounded-full bg-emerald-300/14 blur-2xl" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-200 sm:text-sm">
                {cta.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-[1.95rem] font-semibold text-white sm:mt-4 sm:text-4xl">
                {cta.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-200/85 sm:mt-4 sm:text-base sm:leading-8">
                {cta.description}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={cta.primaryHref} className="btn-primary text-center">
                {cta.primaryLabel}
              </a>
              <a href={cta.secondaryHref} className="btn-secondary text-center">
                {cta.secondaryLabel}
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
