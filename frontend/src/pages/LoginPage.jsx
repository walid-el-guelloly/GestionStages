import React from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { Mail, Lock } from "lucide-react";

const LoginPage = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // On branchera plus tard sur l'API Laravel (auth).
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <main className="mx-auto flex max-w-6xl items-center justify-center px-4 py-16">
        <div className="grid w-full gap-10 md:grid-cols-[1.2fr,1fr] md:items-center">
          {/* Texte pédagogique à gauche */}
          <div className="hidden md:block">
            <h1 className="text-2xl font-bold text-slate-900">
              Welcome to Stagia
            </h1>
            <p className="mt-3 text-sm text-slate-500">
              Log in to access your internship dashboard, manage documents, and
              follow your academic progress. Students, supervisors, and
              administrators share a single, unified platform.
            </p>

            <ul className="mt-5 space-y-2 text-sm text-slate-600">
              <li>• Students: follow your internship status and journal.</li>
              <li>• Supervisors: track students and comment on reports.</li>
              <li>• Administration: validate documents and monitor statistics.</li>
            </ul>
          </div>

          {/* Carte de connexion à droite */}
          <div className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-200">
            <h2 className="text-lg font-semibold text-slate-900">
              Sign in to your account
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Use the credentials provided by your institution.
            </p>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-sm">
              <div>
                <label
                  htmlFor="email"
                  className="mb-1 flex items-center gap-1 text-xs font-medium text-slate-700"
                >
                  <Mail className="h-3 w-3" />
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-primary/20 focus:border-primary focus:ring-2"
                  placeholder="name@university.edu"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-1 flex items-center gap-1 text-xs font-medium text-slate-700"
                >
                  <Lock className="h-3 w-3" />
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  required
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-primary/20 focus:border-primary focus:ring-2"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:-translate-y-[1px] hover:bg-primaryDark"
              >
                Login
              </button>

              <p className="mt-3 text-center text-[11px] text-slate-500">
                If you don&apos;t have access yet, please contact the academic
                administration office.
              </p>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default LoginPage;