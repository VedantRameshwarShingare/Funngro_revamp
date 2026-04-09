export default function Section({ id, eyebrow, title, description, children }) {
  return (
    <section id={id} className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-28">
      {(eyebrow || title || description) ? (
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14 lg:mb-16">
          {eyebrow ? (
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-300 sm:mb-4 sm:text-sm">
              {eyebrow}
            </p>
          ) : null}
          {title ? (
            <h2 className="font-display text-[2rem] font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.8rem]">
              {title}
            </h2>
          ) : null}
          {description ? (
            <p className="mt-4 text-sm leading-7 text-slate-400 sm:mt-5 sm:text-lg sm:leading-8">
              {description}
            </p>
          ) : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}
