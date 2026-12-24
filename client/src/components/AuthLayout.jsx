import { Link } from 'react-router-dom'

function BrandMark() {
  return (
    <Link aria-label="Leavewise home" className="inline-flex items-center gap-3" to="/login">
      <span className="grid size-10 place-items-center rounded-2xl bg-indigo-500 text-white shadow-lg shadow-indigo-950/20">
        <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" className="size-5">
          <path d="M7 3.75h7.5L19 8.2v11.05A1.75 1.75 0 0 1 17.25 21h-10.5A1.75 1.75 0 0 1 5 19.25V5.5c0-.97.78-1.75 1.75-1.75Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
          <path d="M14 4v4.5h4.5M8.5 13h7M8.5 16.5h4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
        </svg>
      </span>
      <span className="text-xl font-semibold tracking-tight text-white">leavewise</span>
    </Link>
  )
}

function PreviewCard() {
  return (
    <div className="relative mt-12 max-w-md rounded-3xl border border-white/10 bg-white/[0.08] p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-indigo-100/70">Your time, well managed</p>
          <p className="mt-1 text-lg font-semibold text-white">Leave overview</p>
        </div>
        <span className="grid size-11 place-items-center rounded-2xl bg-emerald-300/15 text-emerald-200">
          <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
            <path d="M7 3v3m10-3v3M4 9h16M5.5 5h13A1.5 1.5 0 0 1 20 6.5v12a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-12A1.5 1.5 0 0 1 5.5 5Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
            <path d="m8 14 2 2 5-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
          </svg>
        </span>
      </div>
      <div className="mt-7 grid grid-cols-3 gap-3">
        {[
          ['12', 'Annual'],
          ['08', 'Used'],
          ['04', 'Remaining'],
        ].map(([number, label]) => (
          <div className="rounded-2xl bg-slate-950/20 px-3 py-4" key={label}>
            <p className="text-2xl font-semibold tracking-tight text-white">{number}</p>
            <p className="mt-1 text-xs text-indigo-100/65">{label} days</p>
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center gap-3 rounded-2xl bg-white/[0.08] p-3">
        <span className="grid size-9 place-items-center rounded-full bg-amber-200/15 text-amber-200">
          <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 24 24">
            <path d="M12 7v5l3 2m5-2a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
          </svg>
        </span>
        <div>
          <p className="text-sm font-medium text-white">One less thing to worry about</p>
          <p className="text-xs text-indigo-100/60">Simple requests. Clear decisions.</p>
        </div>
      </div>
    </div>
  )
}

export default function AuthLayout({ children, eyebrow, title, description, footer }) {
  return (
    <main className="min-h-screen bg-[#f6f7fb] lg:grid lg:grid-cols-[minmax(360px,0.9fr)_1.1fr]">
      <aside className="relative hidden min-h-screen overflow-hidden bg-[#10162b] px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
        <div aria-hidden="true" className="absolute -left-28 top-1/4 size-80 rounded-full bg-indigo-600/20 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-40 -right-16 size-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="relative z-10"><BrandMark /></div>
        <div className="relative z-10 -mt-8">
          <p className="max-w-md text-sm font-medium uppercase tracking-[0.2em] text-indigo-200/70">A little more breathing room</p>
          <h1 className="mt-5 max-w-lg text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
            Time away should feel like time away.
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-slate-300/75">
            Keep leave requests, approvals, and your team’s plans together in one calm, clear place.
          </p>
          <PreviewCard />
        </div>
        <p className="relative z-10 text-sm text-slate-400">Thoughtful time off, made simple.</p>
      </aside>

      <section className="flex min-h-screen flex-col px-5 py-7 sm:px-8 lg:px-12 xl:px-20">
        <div className="flex items-center justify-between lg:justify-end">
          <div className="lg:hidden"><BrandMark /></div>
          <span className="text-xs font-medium text-slate-400">EMPLOYEE LEAVE MANAGEMENT</span>
        </div>
        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-[440px]">
            <div className="mb-8">
              <p className="text-sm font-semibold text-indigo-600">{eyebrow}</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-[2.1rem]">{title}</h2>
              <p className="mt-2 text-[15px] leading-6 text-slate-500">{description}</p>
            </div>
            {children}
            <div className="mt-7 text-center text-sm text-slate-500">{footer}</div>
          </div>
        </div>
        <p className="text-center text-xs text-slate-400">© {new Date().getFullYear()} Leavewise · Make space for what matters.</p>
      </section>
    </main>
  )
}
