import React, { useState } from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { Mail, Lock, GraduationCap } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("admin@stagia.test"); // pratique pour tester
  const [password, setPassword] = useState("password"); // pratique pour tester
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password); // appelle l’API via AuthContext
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 text-slate-900">
      <Header />

      <main className="mx-auto flex max-w-6xl items-center justify-center px-4 py-16">
        <div className="w-full max-w-md">
          {/* Petit header centré au-dessus du formulaire */}
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white shadow-md shadow-blue-200">
              <GraduationCap className="h-5 w-5" />
            </div>
            <h1 className="text-xl font-semibold text-slate-900">
              Sign in to Stagia
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Use your institutional credentials to access your internship
              space.
            </p>
          </div>

          {/* Carte de login */}
          <div className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-200">
            <h2 className="text-base font-semibold text-slate-900">Login</h2>
            <p className="mt-1 text-xs text-slate-500">
              Students, supervisors, and administrators share the same login
              page.
            </p>

            {error && (
              <div className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
                {error}
              </div>
            )}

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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-primary/20 focus:border-primary focus:ring-2"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:-translate-y-[1px] hover:bg-primaryDark disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Logging in..." : "Login"}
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