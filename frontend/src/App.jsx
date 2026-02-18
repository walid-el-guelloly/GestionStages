import React from "react";

function App() {
  return (
    <div className="min-h-screen bg-background text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-20 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4">
          {/* Logo + nom plateforme */}
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-primary text-white shadow-md">
              <span className="text-lg font-bold">U</span>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">UniStages</div>
              <div className="text-xs text-muted">
                Internship Management Platform
              </div>
            </div>
          </div>

          {/* Liens de navigation */}
          <nav className="hidden items-center gap-6 text-sm font-medium text-muted md:flex">
            <a href="#home" className="hover:text-primary">
              Home
            </a>
            <a href="#features" className="hover:text-primary">
              Features
            </a>
            <a href="#contact" className="hover:text-primary">
              Contact
            </a>
          </nav>

          {/* Boutons droite : langue + login */}
          <div className="flex items-center gap-3">
            {/* Sélecteur de langue (FR / EN - pour l'instant visuel seulement) */}
            <button className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-muted hover:border-primary hover:text-primary">
              FR | EN
            </button>

            <button className="hidden rounded-full border border-slate-200 px-4 py-1.5 text-sm font-medium text-slate-700 hover:border-primary hover:text-primary md:inline-flex">
              Login
            </button>
            <button className="rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-primaryDark">
              Student Registration
            </button>
          </div>
        </div>
      </header>

      {/* Section Hero */}
      <main id="home" className="mx-auto max-w-6xl px-4 pb-16 pt-10 md:pt-16">
        <section className="grid gap-10 md:grid-cols-2 md:items-center">
          {/* Texte principal */}
          <div>
            <div className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-primary">
              Academic Excellence
            </div>

            <h1 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl md:text-5xl">
              Manage your academic{" "}
              <span className="text-primary">internships</span> easily
            </h1>

            <p className="mt-4 max-w-xl text-sm text-muted sm:text-base">
              A centralized platform for students, faculty, and administration
              to manage the entire internship lifecycle — from application to
              final evaluation.
            </p>

            {/* Boutons CTA */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 hover:bg-primaryDark">
                Get Started Now
              </button>
              <button className="rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-800 hover:border-primary hover:text-primary">
                View Demo
              </button>
            </div>

            {/* Petite stat */}
            <div className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-sm shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-primary">
                <span className="text-lg font-bold">500+</span>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Partnered Companies
                </div>
                <div className="text-sm font-medium">
                  Trusted by universities and industry leaders
                </div>
              </div>
            </div>
          </div>

          {/* Bloc image droite (pour l'instant un simple bloc illustratif) */}
          <div className="flex items-center justify-center md:justify-end">
            <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-lg">
              <div className="h-52 bg-gradient-to-tr from-primary via-primaryDark to-primaryLight sm:h-64" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="rounded-2xl bg-white/90 px-5 py-4 text-center shadow-lg backdrop-blur">
                  <div className="text-xs font-semibold uppercase tracking-wide text-primary">
                    Internship Management
                  </div>
                  <div className="mt-2 text-sm text-muted">
                    Replace this block later with a real image or illustration.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section Features */}
        <section id="features" className="mt-20">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900">
              Our Key Features
            </h2>
            <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-primary" />
            <p className="mx-auto mt-3 max-w-2xl text-sm text-muted sm:text-base">
              Everything you need to manage internships in one place. We bridge
              the gap between academic requirements and industry practices.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {/* Feature 1 */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-primary">
                📊
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                Easy Tracking
              </h3>
              <p className="mt-2 text-sm text-muted">
                Monitor student internship progress from declaration to final
                evaluation with clear status indicators.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-primary">
                🤝
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                Structured Workflow
              </h3>
              <p className="mt-2 text-sm text-muted">
                Manage document requests, supervision, and deliverables in a
                single, centralized platform.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-primary">
                📁
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                Secure Documents
              </h3>
              <p className="mt-2 text-sm text-muted">
                Store internship agreements, reports, and certificates securely
                with full history and traceability.
              </p>
            </div>
          </div>
        </section>

        {/* Section Call-to-action */}
        <section className="mt-20 rounded-3xl bg-primary px-6 py-10 text-center text-white md:px-10">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Ready to start your professional journey?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-blue-100 sm:text-base">
            Join students and supervisors using UniStages to simplify internship
            management and improve academic follow‑up.
          </p>
          <button className="mt-6 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-primary hover:bg-blue-50">
            Register Now
          </button>
        </section>
      </main>

      {/* Footer */}
      <footer
        id="contact"
        className="mt-16 border-t bg-white py-8 text-sm text-muted"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-primary text-white">
                <span className="text-sm font-bold">U</span>
              </div>
              <span className="text-sm font-semibold text-slate-900">
                UniStages
              </span>
            </div>
            <p className="mt-2 text-xs">
              A dedicated platform to manage academic internships and connect
              students, supervisors, and administration.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-900">
                Contact
              </h4>
              <p className="mt-2 text-xs">
                123 University Ave
                <br />
                Academic City
              </p>
              <p className="mt-1 text-xs">support@unistages.edu</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-900">
                Links
              </h4>
              <ul className="mt-2 space-y-1 text-xs">
                <li>Internship Guidelines</li>
                <li>Faculty Portal</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-900">
                Follow us
              </h4>
              <div className="mt-2 flex gap-2 text-xs">
                <span>LinkedIn</span>
                <span>Twitter</span>
                <span>Facebook</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 text-center text-[11px] text-slate-400">
          © {new Date().getFullYear()} UniStages Internship Management Platform.
          All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;