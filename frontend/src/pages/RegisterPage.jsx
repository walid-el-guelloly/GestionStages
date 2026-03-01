import React, { useEffect, useState } from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { GraduationCap, Mail, Lock, Phone, IdCard } from "lucide-react";
import { getFilieres, registerStudent } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const { setUser, setToken } = useAuth();
  const navigate = useNavigate();

  const [filieres, setFilieres] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    cne: "",
    phone: "",
    annee_etude: "",
    filiere_id: "",
  });
  const [loadingFilieres, setLoadingFilieres] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadFilieres = async () => {
      try {
        const data = await getFilieres(null);
        setFilieres(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingFilieres(false);
      }
    };

    loadFilieres();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validation simple côté front pour le domaine email
    if (!form.email.toLowerCase().endsWith("@ofppt-edu.ma")) {
      setError("Email must belong to @ofppt-edu.ma domain.");
      return;
    }

    setSubmitting(true);
    try {
      const data = await registerStudent(form);
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("stagia_token", data.token);
      localStorage.setItem("stagia_user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 text-slate-900">
      <Header />

      <main className="mx-auto flex max-w-6xl items-center justify-center px-4 py-16">
        <div className="w-full max-w-lg">
          {/* Header de page */}
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white shadow-md shadow-blue-200">
              <GraduationCap className="h-5 w-5" />
            </div>
            <h1 className="text-xl font-semibold text-slate-900">
              Student registration
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Create your internship account using your institutional email
              address.
            </p>
          </div>

          {/* Carte d'inscription */}
          <div className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-200">
            <h2 className="text-base font-semibold text-slate-900">
              Create your account
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Only students with an{" "}
              <span className="font-medium text-slate-700">
                @ofppt-edu.ma
              </span>{" "}
              email can register.
            </p>

            {error && (
              <div className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
                {error}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="mt-4 grid gap-3 text-sm md:grid-cols-2"
            >
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1 block text-xs font-medium text-slate-700"
                  >
                    Full name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-primary/20 focus:border-primary focus:ring-2"
                    placeholder="e.g. Ahmed El Idrissi"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1 flex items-center gap-1 text-xs font-medium text-slate-700"
                  >
                    <Mail className="h-3 w-3" />
                    Institutional email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-primary/20 focus:border-primary focus:ring-2"
                    placeholder="prenom.nom@ofppt-edu.ma"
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
                    name="password"
                    type="password"
                    required
                    value={form.password}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-primary/20 focus:border-primary focus:ring-2"
                    placeholder="Choose a secure password"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="cne"
                    className="mb-1 flex items-center gap-1 text-xs font-medium text-slate-700"
                  >
                    <IdCard className="h-3 w-3" />
                    CNE
                  </label>
                  <input
                    id="cne"
                    name="cne"
                    type="text"
                    required
                    value={form.cne}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-primary/20 focus:border-primary focus:ring-2"
                    placeholder="Student CNE"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1 flex items-center gap-1 text-xs font-medium text-slate-700"
                  >
                    <Phone className="h-3 w-3" />
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="text"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-primary/20 focus:border-primary focus:ring-2"
                    placeholder="Phone number"
                  />
                </div>

                <div>
                  <label
                    htmlFor="annee_etude"
                    className="mb-1 block text-xs font-medium text-slate-700"
                  >
                    Study year (optional)
                  </label>
                  <input
                    id="annee_etude"
                    name="annee_etude"
                    type="text"
                    value={form.annee_etude}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-primary/20 focus:border-primary focus:ring-2"
                    placeholder="e.g. 2026"
                  />
                </div>

                <div>
                  <label
                    htmlFor="filiere_id"
                    className="mb-1 block text-xs font-medium text-slate-700"
                  >
                    Programme
                  </label>
                  <select
                    id="filiere_id"
                    name="filiere_id"
                    required
                    disabled={loadingFilieres}
                    value={form.filiere_id}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-primary/20 focus:border-primary focus:ring-2"
                  >
                    <option value="">
                      {loadingFilieres
                        ? "Loading programmes..."
                        : "Select your programme"}
                    </option>
                    {filieres.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 w-full rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:-translate-y-[1px] hover:bg-primaryDark disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? "Creating account..." : "Register"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default RegisterPage;