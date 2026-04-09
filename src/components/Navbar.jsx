import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Teen Page', to: '/' },
  { label: 'Company Page', to: '/company' },
];

function MenuIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6">
      <path
        d="m6 6 12 12M18 6 6 18"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 sm:pt-4 lg:px-8">
        <div className="surface-panel flex items-center justify-between rounded-[24px] px-3.5 py-3 sm:rounded-[28px] sm:px-5 sm:py-4">
          <Link to="/" className="flex min-w-0 items-center gap-3">
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-emerald-300/30 bg-[linear-gradient(180deg,rgba(16,185,129,0.2),rgba(16,185,129,0.08))] shadow-[0_0_36px_rgba(16,185,129,0.16)] sm:h-11 sm:w-11">
              <span className="absolute inset-0 rounded-2xl bg-emerald-300/10 blur-md" />
              <span className="relative font-display text-base font-semibold text-emerald-200 sm:text-lg">F</span>
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-base font-semibold tracking-wide text-white sm:text-lg">
                Funngro
              </p>
              <p className="truncate text-[11px] text-slate-400 sm:text-xs">Teen talent marketplace</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 rounded-full border border-white/8 bg-slate-950/40 p-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  [
                    'rounded-full px-4 py-2 text-sm font-medium transition duration-300',
                    isActive
                      ? 'bg-white/8 text-white ring-1 ring-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:block">
            <a href="#cta" className="btn-primary">
              Start with Funngro
            </a>
          </div>

          <button
            type="button"
            className="inline-flex shrink-0 rounded-full border border-white/10 bg-slate-950/40 p-2 text-slate-200 md:hidden"
            onClick={() => setIsOpen((open) => !open)}
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
          >
            {isOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {isOpen ? (
        <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8 md:hidden">
          <div className="surface-panel rounded-[24px] px-4 py-4">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    [
                      'rounded-2xl px-4 py-3 text-sm font-medium transition duration-300',
                      isActive
                        ? 'bg-white/8 text-white ring-1 ring-white/10'
                        : 'bg-white/[0.03] text-slate-300 hover:bg-white/[0.06] hover:text-white',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <a href="#cta" className="btn-primary mt-2 text-center" onClick={() => setIsOpen(false)}>
                Start with Funngro
              </a>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
