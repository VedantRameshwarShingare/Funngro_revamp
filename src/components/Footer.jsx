const footerLinks = [
  'Teenlancers',
  'For Companies',
  'School Partnerships',
  'Success Stories',
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[linear-gradient(180deg,rgba(2,6,23,0.4),rgba(2,6,23,0.92))]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <div className="space-y-4">
          <p className="font-display text-xl font-semibold text-white sm:text-2xl">Funngro</p>
          <p className="max-w-xl text-sm leading-7 text-slate-400">
            A premium platform connecting ambitious teens with fast-moving companies. Build
            portfolios, launch careers early, and get real work done with fresh talent.
          </p>
          <div className="flex flex-wrap gap-2.5 text-xs text-slate-300 sm:gap-3 sm:text-sm">
            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1">
              India-wide opportunities
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
              Verified companies
            </span>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {footerLinks.map((link) => (
            <a
              key={link}
              href="#top"
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300 transition hover:-translate-y-0.5 hover:border-emerald-400/30 hover:text-white"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-slate-500">
        © 2026 Funngro inspired showcase. Built with React, React Router, and Tailwind CSS.
      </div>
    </footer>
  );
}
