// import React from "react";

import Header from "../components/layout/Header";

import Footer from "../components/layout/Footer";

import { useAuth } from "../context/AuthContext";

import { BarChart3, FileText, Users, GraduationCap } from "lucide-react";

import AnnouncementsSection from "../components/dashboard/AnnouncementsSection";

import React, { useEffect, useState } from "react";

import { getAdminStats, createStage, getMyStage } from "../services/api";

import StagesSection from "../components/dashboard/StagesSection";
import StudentDocumentsSection from "../components/dashboard/StudentDocumentsSection";
import AdminDocumentsSection from "../components/dashboard/AdminDocumentsSection";

const DashboardPage = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-sm text-slate-600">
          You must be logged in to access the dashboard.
        </p>
      </div>
    );
  }

  const roleSlug = user.role?.slug;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-slate-100 to-slate-50 text-slate-900">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-10 space-y-8">
        {/* Carte d'accueil */}

        <section className="rounded-2xl bg-white p-5 shadow-sm shadow-slate-200 ring-1 ring-slate-100">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3">
              <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white shadow-md shadow-blue-200">
                <GraduationCap className="h-5 w-5" />
              </div>

              <div>
                <h1 className="text-xl font-semibold text-slate-900">
                  Welcome to Stagia Dashboard
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                  Manage internships, follow announcements, and access academic
                  information based on your role.
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-slate-600">
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                    Role: {user.role?.name}
                  </span>

                  {user.filiere?.name && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 font-medium text-primary">
                      Programme: {user.filiere.name}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="grid gap-2 text-xs text-slate-600 sm:text-sm">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                <span className="text-slate-500">Signed in as</span>

                <span className="font-medium text-slate-800">{user.name}</span>
              </div>

              {roleSlug === "stagiaire" && (
                <div className="flex items-center justify-between rounded-xl bg-blue-50/60 px-3 py-2 text-xs">
                  <span className="text-blue-700">
                    Current internship status:
                  </span>

                  <span className="font-semibold text-blue-900">
                    {humanStageStatus(user.stage_status)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Sections spécifiques par rôle */}

        {/* <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {roleSlug === "admin" && <AdminDashboard />}

          {roleSlug === "encadrant" && <EncadrantDashboard />}

          {roleSlug === "stagiaire" && <StagiaireDashboard user={user} />}

        </section> */}

        {/* Sections spécifiques par rôle */}

        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
          {roleSlug === "admin" && <AdminDashboard />}

          {roleSlug === "encadrant" && <EncadrantDashboard />}

          {roleSlug === "stagiaire" && <StagiaireDashboard user={user} />}
          {(roleSlug === "admin" || roleSlug === "encadrant") && (
            <StagesSection />
          )}
          {roleSlug === "admin" && <AdminDocumentsSection />}
        </div>

        {/* Annonces */}

        <AnnouncementsSection />
      </main>

      <Footer />
    </div>
  );
};

const humanStageStatus = (status) => {
  switch (status) {
    case "inscrit":
      return "Inscrit";

    case "demande_stage":
      return "Demande de stage en cours";

    case "stage_trouve":
      return "Stage trouvé";

    case "stage_en_cours":
      return "Stage en cours";

    case "stage_termine":
      return "Stage terminé";

    default:
      return status || "N/A";
  }
};

const AdminDashboard = () => {
  const { token } = useAuth();

  const [stats, setStats] = useState({
    total_students: 0,

    internships_in_progress: 0,

    internships_completed: 0,
  });

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    const loadStats = async () => {
      try {
        setError("");

        const data = await getAdminStats(token);

        setStats(data);
      } catch (err) {
        setError(err.message || "Failed to load stats");
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      loadStats();
    }
  }, [token]);

  return (
    <section className="col-span-1 md:col-span-2 xl:col-span-3 rounded-2xl bg-white p-5 shadow-sm shadow-slate-200 ring-1 ring-slate-100">
      <h2 className="text-sm font-semibold text-slate-900">Global overview</h2>

      <p className="mt-1 text-xs text-slate-500">
        Key indicators about students and internships across all programmes.
      </p>

      {error && (
        <div className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
          {error}
        </div>
      )}

      {/* <div className="mt-4 grid gap-3">
        <StatCard
          label="Students (all programmes)"
          value={loading ? "-" : stats.total_students}
          icon={<Users className="h-4 w-4" />}
        />

        <StatCard
          label="Internships in progress"
          value={loading ? "-" : stats.internships_in_progress}
          icon={<BarChart3 className="h-4 w-4" />}
        />

        <StatCard
          label="Completed internships"
          value={loading ? "-" : stats.internships_completed}
          icon={<FileText className="h-4 w-4" />}
        />
      </div> */}

      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <StatCard
          label="Students (all programmes)"
          value={loading ? "-" : stats.total_students}
          icon={<Users className="h-4 w-4" />}
        />

        <StatCard
          label="Internships in progress"
          value={loading ? "-" : stats.internships_in_progress}
          icon={<BarChart3 className="h-4 w-4" />}
        />

        <StatCard
          label="Completed internships"
          value={loading ? "-" : stats.internships_completed}
          icon={<FileText className="h-4 w-4" />}
        />
      </div>
    </section>
  );
};

const StatCard = ({ label, value, icon }) => (
  <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-3 shadow-sm shadow-slate-100">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-[11px] text-slate-500">{label}</p>

        <p className="mt-1 text-xs font-semibold text-slate-800">{value}</p>
      </div>

      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-primary">
        {icon}
      </div>
    </div>
  </div>
);

const EncadrantDashboard = () => {
  return (
    <section className="col-span-1 md:col-span-2 xl:col-span-3 rounded-2xl bg-white p-5 shadow-sm shadow-slate-200 ring-1 ring-slate-100">
      <h2 className="text-sm font-semibold text-slate-900">
        Supervision overview
      </h2>

      <p className="mt-1 text-xs text-slate-500">
        This section will show the list of students you supervise, their
        internship status, and access to their journals.
      </p>

      <div className="mt-4 rounded-xl bg-slate-50/70 p-4 text-xs text-slate-600 shadow-inner shadow-slate-100">
        <p>
          No supervised students are displayed yet. We will connect this section
          to the backend once student–supervisor assignments are implemented.
        </p>
      </div>
    </section>
  );
};

const StagiaireDashboard = ({ user }) => {
  return (
    <section className="col-span-1 md:col-span-2 xl:col-span-3 rounded-2xl bg-white p-5 shadow-sm shadow-slate-200 ring-1 ring-slate-100">
      <h2 className="text-sm font-semibold text-slate-900">
        Internship status
      </h2>

      <p className="mt-1 text-xs text-slate-500">
        Summary of your current internship progress and next steps.
      </p>

      <div className="mt-4 grid gap-3">
        <div className="rounded-xl bg-slate-50/70 p-4 shadow-inner shadow-slate-100">
          <p className="text-[11px] font-medium text-slate-600">
            Current status
          </p>

          <p className="mt-1 text-sm font-semibold text-slate-900">
            {humanStageStatus(user.stage_status)}
          </p>

          <p className="mt-2 text-[11px] text-slate-500">
            As you declare your internship, start it, and submit your
            deliverables, this status will automatically update.
          </p>
        </div>

        <div className="rounded-xl bg-slate-50/70 p-4 shadow-inner shadow-slate-100">
          <p className="text-[11px] font-medium text-slate-600">
            Next steps (preview)
          </p>

          <ul className="mt-2 list-disc space-y-1 pl-4 text-[11px] text-slate-600">
            <li>Declare your internship details</li>

            <li>Fill in your weekly internship journal</li>

            <li>Upload your final report and presentation</li>
          </ul>
        </div>
      </div>
      {/* Nouvelle section de déclaration de stage */}
      <StudentStageSection />
      <StudentDocumentsSection />
    </section>
  );
};

const StudentStageSection = () => {
  const { token, user, setUser } = useAuth();
  const [stage, setStage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    entreprise: "",
    ville: "",
    sujet: "",
    date_debut: "",
    date_fin: "",
    tuteur_nom: "",
    tuteur_email: "",
    tuteur_telephone: "",
  });

  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!token) return;
      setLoading(true);
      setError("");
      try {
        const data = await getMyStage(token);
        if (data) setStage(data);
      } catch (err) {
        setError(err.message || "Failed to load internship");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) return;

    setSubmitting(true);
    setError("");

    try {
      const newStage = await createStage(token, form);
      setStage(newStage);

      // Mettre à jour le statut du stagiaire dans le contexte + localStorage
      if (user) {
        const updatedUser = { ...user, stage_status: "stage_trouve" };
        setUser(updatedUser);
        localStorage.setItem("stagia_user", JSON.stringify(updatedUser));
      }
    } catch (err) {
      setError(err.message || "Failed to declare internship");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="mt-4 rounded-xl bg-slate-50/70 p-4 text-xs text-slate-500 shadow-inner shadow-slate-100">
        Loading internship information...
      </div>
    );
  }

  if (stage) {
    return (
      <div className="mt-4 rounded-xl bg-slate-50/70 p-4 text-xs text-slate-700 shadow-inner shadow-slate-100">
        <p className="text-[11px] font-medium text-slate-600">
          Declared internship
        </p>
        <div className="mt-2 grid gap-2 md:grid-cols-2">
          <div>
            <p className="text-[11px] text-slate-500">Company</p>
            <p className="text-sm font-semibold text-slate-900">
              {stage.entreprise}
            </p>
            {stage.ville && (
              <p className="text-[11px] text-slate-500">{stage.ville}</p>
            )}
          </div>
          <div>
            <p className="text-[11px] text-slate-500">Subject</p>
            <p className="text-sm font-semibold text-slate-900">
              {stage.sujet}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-500">Dates</p>
            <p className="text-[11px] text-slate-700">
              {stage.date_debut || "N/A"} – {stage.date_fin || "N/A"}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-500">Company supervisor</p>
            <p className="text-[11px] text-slate-700">
              {stage.tuteur_nom || "N/A"}
            </p>
            {stage.tuteur_email && (
              <p className="text-[11px] text-slate-500">
                {stage.tuteur_email} {stage.tuteur_telephone && " · "}{" "}
                {stage.tuteur_telephone}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Aucun stage : afficher le formulaire
  return (
    <div className="mt-4 rounded-xl bg-slate-50/70 p-4 text-xs text-slate-700 shadow-inner shadow-slate-100">
      <p className="text-[11px] font-medium text-slate-600">
        Declare your internship
      </p>
      <p className="mt-1 text-[11px] text-slate-500">
        Fill in this form once you have found your internship. Your academic
        status will be updated accordingly.
      </p>

      {error && (
        <div className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-3 grid gap-3 md:grid-cols-2">
        <div className="space-y-3">
          <div>
            <label
              htmlFor="entreprise"
              className="mb-1 block text-[11px] font-medium text-slate-700"
            >
              Company
            </label>
            <input
              id="entreprise"
              name="entreprise"
              type="text"
              required
              value={form.entreprise}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none ring-primary/20 focus:border-primary focus:ring-2"
              placeholder="Company name"
            />
          </div>
          <div>
            <label
              htmlFor="ville"
              className="mb-1 block text-[11px] font-medium text-slate-700"
            >
              City (optional)
            </label>
            <input
              id="ville"
              name="ville"
              type="text"
              value={form.ville}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none ring-primary/20 focus:border-primary focus:ring-2"
              placeholder="City"
            />
          </div>
          <div>
            <label
              htmlFor="sujet"
              className="mb-1 block text-[11px] font-medium text-slate-700"
            >
              Internship subject
            </label>
            <input
              id="sujet"
              name="sujet"
              type="text"
              required
              value={form.sujet}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none ring-primary/20 focus:border-primary focus:ring-2"
              placeholder="Project / mission title"
            />
          </div>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="date_debut"
                className="mb-1 block text-[11px] font-medium text-slate-700"
              >
                Start date
              </label>
              <input
                id="date_debut"
                name="date_debut"
                type="date"
                value={form.date_debut}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs outline-none ring-primary/20 focus:border-primary focus:ring-2"
              />
            </div>
            <div>
              <label
                htmlFor="date_fin"
                className="mb-1 block text-[11px] font-medium text-slate-700"
              >
                End date
              </label>
              <input
                id="date_fin"
                name="date_fin"
                type="date"
                value={form.date_fin}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs outline-none ring-primary/20 focus:border-primary focus:ring-2"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="tuteur_nom"
              className="mb-1 block text-[11px] font-medium text-slate-700"
            >
              Company supervisor (optional)
            </label>
            <input
              id="tuteur_nom"
              name="tuteur_nom"
              type="text"
              value={form.tuteur_nom}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none ring-primary/20 focus:border-primary focus:ring-2"
              placeholder="Name"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="tuteur_email"
                className="mb-1 block text-[11px] font-medium text-slate-700"
              >
                Supervisor email
              </label>
              <input
                id="tuteur_email"
                name="tuteur_email"
                type="email"
                value={form.tuteur_email}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none ring-primary/20 focus:border-primary focus:ring-2"
                placeholder="email@example.com"
              />
            </div>
            <div>
              <label
                htmlFor="tuteur_telephone"
                className="mb-1 block text-[11px] font-medium text-slate-700"
              >
                Supervisor phone
              </label>
              <input
                id="tuteur_telephone"
                name="tuteur_telephone"
                type="text"
                value={form.tuteur_telephone}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none ring-primary/20 focus:border-primary focus:ring-2"
                placeholder="Phone number"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-1 inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-blue-200 transition hover:-translate-y-[1px] hover:bg-primaryDark disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? "Submitting..." : "Declare internship"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DashboardPage;
