export default function Card({ icon, title, description, meta, children, className = '' }) {
  return (
    <article
      className={[
        'surface-card group relative h-full overflow-hidden rounded-[24px] p-4 transition duration-300 hover:-translate-y-1 hover:border-emerald-300/24 hover:shadow-[0_32px_90px_rgba(2,12,27,0.5)] sm:rounded-[30px] sm:p-6 sm:hover:-translate-y-1.5',
        className,
      ].join(' ')}
    >
      <div className="pointer-events-none absolute inset-x-6 top-0 h-20 rounded-full bg-emerald-300/8 blur-2xl transition duration-300 group-hover:bg-emerald-300/12" />
      {icon ? (
        <div className="relative mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-300/14 bg-[linear-gradient(180deg,rgba(16,185,129,0.18),rgba(16,185,129,0.06))] text-emerald-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:mb-5 sm:h-12 sm:w-12">
          {icon}
        </div>
      ) : null}
      <div className="relative space-y-3">
        {meta ? <p className="text-xs font-semibold text-emerald-300 sm:text-sm">{meta}</p> : null}
        <h3 className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">{title}</h3>
        {description ? <p className="text-sm leading-7 text-slate-400">{description}</p> : null}
        {children}
      </div>
    </article>
  );
}
