function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
      <path
        d="m5 12 4.2 4.2L19 6.5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export default function PageHero({
  badge,
  title,
  description,
  ctaLabel,
  ctaHref,
  secondaryLabel,
  secondaryHref,
  highlights,
  stats,
  panelTitle,
  panelItems,
}) {
  return (
    <section id="top" className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-10 lg:px-8 lg:pb-28 lg:pt-14">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="animate-enter space-y-6 sm:space-y-8">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:px-4 sm:text-sm">
            <span className="animate-pulse-soft h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(52,211,153,0.9)]" />
            <span className="truncate">{badge}</span>
          </div>

          <div className="space-y-4 sm:space-y-6">
            <h1 className="max-w-4xl font-display text-[2.55rem] font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-5xl lg:text-[4.4rem] lg:leading-[1.02]">
              {title}
            </h1>
            <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-xl sm:leading-9">{description}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={ctaHref} className="btn-primary text-center">
              {ctaLabel}
            </a>
            <a href={secondaryHref} className="btn-secondary text-center">
              {secondaryLabel}
            </a>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1 sm:gap-3">
            {highlights.map((item) => (
              <div
                key={item}
                className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.045] px-3.5 py-2 text-xs text-slate-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:px-4 sm:text-sm"
              >
                <span className="text-emerald-300">
                  <CheckIcon />
                </span>
                <span className="truncate">{item}</span>
              </div>
            ))}
          </div>

          <div className="grid gap-3 pt-1 sm:grid-cols-3 sm:gap-4 sm:pt-2">
            {stats.map((stat) => (
              <div key={stat.label} className="surface-card rounded-[24px] p-4 sm:rounded-[28px] sm:p-5">
                <p className="font-display text-[1.75rem] font-semibold tracking-tight text-white sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="animate-enter-delayed">
          <div className="surface-panel relative overflow-hidden rounded-[28px] p-4 sm:rounded-[34px] sm:p-7">
            <div className="animate-float absolute -right-12 top-12 h-32 w-32 rounded-full bg-sky-400/12 blur-3xl sm:h-40 sm:w-40" />
            <div className="absolute inset-x-6 top-0 h-24 rounded-full bg-emerald-400/18 blur-3xl sm:inset-x-10 sm:h-32" />
            <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(255,255,255,0.06),transparent_42%)]" />
            <div className="relative space-y-4 sm:space-y-6">
              <div className="flex flex-col gap-3 rounded-[24px] border border-white/10 bg-slate-950/72 px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:flex-row sm:items-center sm:justify-between sm:rounded-3xl sm:px-5">
                <div>
                  <p className="text-xs text-slate-400 sm:text-sm">Live Opportunity Board</p>
                  <p className="font-display text-lg font-semibold text-white sm:text-xl">{panelTitle}</p>
                </div>
                <span className="w-fit rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300 sm:text-sm">
                  Active
                </span>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {panelItems.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition duration-300 hover:scale-[1.015] hover:border-emerald-400/25 sm:rounded-3xl sm:p-5"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <p className="font-display text-base font-semibold text-white sm:text-lg">{item.title}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-400">{item.subtitle}</p>
                      </div>
                      <span className="w-fit rounded-full bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-emerald-300 sm:text-xs">
                        {item.tag}
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.pills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-slate-300 sm:text-xs"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
