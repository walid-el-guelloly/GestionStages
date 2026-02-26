// import React from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { BarChart3, FileText, Users } from "lucide-react";
import { getAdminStats } from "../services/api";
import AnnouncementsSection from "../components/dashboard/AnnouncementsSection";

const DashboardPage = () => {
  const { user } = useAuth();

  if (!user) {
    // Normalement jamais appelé grâce à ProtectedRoute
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
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-2xl font-bold text-slate-900">
          Stagia Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Welcome, <span className="font-semibold">{user.name}</span> (
          {user.role?.name}).
        </p>

        {/* Dashboard selon le rôle */}
        <div className="mt-8 space-y-8">
          {roleSlug === "admin" && <AdminDashboard />}
          {roleSlug === "encadrant" && <EncadrantDashboard />}
          {roleSlug === "stagiaire" && <StagiaireDashboard user={user} />}

          <AnnouncementsSection />
        </div>
      </main>

      <Footer />
    </div>
  );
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
    <section>
      <h2 className="text-lg font-semibold text-slate-900">
        Global overview
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        This section shows global statistics about students and internships.
      </p>

      {error && (
        <div className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
          {error}
        </div>
      )}

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <StatCard
          label="Students (all filières)"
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
  <div className="rounded-2xl bg-white p-4 shadow-sm shadow-slate-200">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs text-slate-500">{label}</p>
        <p className="mt-1 text-xl font-semibold text-slate-900">{value}</p>
      </div>
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-primary">
        {icon}
      </div>
    </div>
  </div>
);

const EncadrantDashboard = () => {
  return (
    <section>
      <h2 className="text-lg font-semibold text-slate-900">
        Supervision overview
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        This section will show the list of students you supervise, their
        internship status, and access to their journals.
      </p>

      <div className="mt-4 rounded-2xl bg-white p-6 text-sm text-slate-600 shadow-sm shadow-slate-200">
        <p>
          No supervised students are displayed yet. We will connect this section
          to the backend once student–supervisor assignments are implemented.
        </p>
      </div>
    </section>
  );
};

const StagiaireDashboard = ({ user }) => {
  const stageStatus = user.stage_status || "inscrit";

  const humanLabel = {
    inscrit: "Inscrit",
    demande_stage: "Demande de stage en cours",
    stage_trouve: "Stage trouvé",
    stage_en_cours: "Stage en cours",
    stage_termine: "Stage terminé",
  }[stageStatus] || stageStatus;

  return (
    <section>
      <h2 className="text-lg font-semibold text-slate-900">
        Internship status
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        This section summarizes your current internship progress.
      </p>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-5 shadow-sm shadow-slate-200">
          <p className="text-xs font-medium text-slate-500">Current status</p>
          <p className="mt-2 text-base font-semibold text-slate-900">
            {humanLabel}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            As you declare your internship, start it, and submit your
            deliverables, this status will automatically update.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm shadow-slate-200">
          <p className="text-xs font-medium text-slate-500">
            Next steps (preview)
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-600">
            <li>Declare your internship details</li>
            <li>Fill in your weekly internship journal</li>
            <li>Upload your final report and presentation</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default DashboardPage;