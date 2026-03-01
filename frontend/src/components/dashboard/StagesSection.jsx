import React, { useEffect, useState } from "react";
import {
  Briefcase,
  Building2,
  User,
  CalendarRange,
  MapPin,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { getStages } from "../../services/api";

const statusLabels = {
  declare: { label: "Declared", color: "bg-amber-50 text-amber-700" },
  en_cours: { label: "In progress", color: "bg-blue-50 text-blue-700" },
  termine: { label: "Completed", color: "bg-emerald-50 text-emerald-700" },
};

const StagesSection = () => {
  const { user, token } = useAuth();
  const roleSlug = user?.role?.slug;

  const [stages, setStages] = useState([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      if (!token) return;
      setLoading(true);
      setError("");
      try {
        const data = await getStages(token, page);
        setStages(data.data || []);
        setLastPage(data.meta?.last_page || 1);
      } catch (err) {
        setError(err.message || "Failed to load internships");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [token, page]);

  if (!user || (roleSlug !== "admin" && roleSlug !== "encadrant")) {
    return null;
  }

  return (
    <section className="mt-10 rounded-2xl bg-white p-5 shadow-sm shadow-slate-200 ring-1 ring-slate-100">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-primaryLight text-white shadow-md shadow-blue-200">
            <Briefcase className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Internship declarations
            </h2>
            <p className="text-xs text-slate-500">
              Overview of declared internships
              {roleSlug === "encadrant"
                ? " in your programme."
                : " across all programmes."}
            </p>
          </div>
        </div>
      </div>

      {/* Contenu */}
      <div className="mt-4 space-y-3">
        {loading && (
          <p className="text-xs text-slate-500">Loading internships...</p>
        )}

        {error && !loading && (
          <div className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && stages.length === 0 && (
          <p className="text-xs text-slate-500">
            No internships have been declared yet.
          </p>
        )}

        {stages.map((stage) => (
          <StageCard key={stage.id} stage={stage} />
        ))}
      </div>

      {/* Pagination */}
      {lastPage > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3 text-xs text-slate-600">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="rounded-full border border-slate-200 px-3 py-1 disabled:cursor-not-allowed disabled:opacity-50 hover:border-primary hover:text-primary"
          >
            Previous
          </button>
          <span>
            Page <span className="font-semibold text-slate-800">{page}</span> of{" "}
            <span className="font-semibold text-slate-800">{lastPage}</span>
          </span>
          <button
            onClick={() => setPage((p) => Math.min(lastPage, p + 1))}
            disabled={page === lastPage}
            className="rounded-full border border-slate-200 px-3 py-1 disabled:cursor-not-allowed disabled:opacity-50 hover:border-primary hover:text-primary"
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
};

const StageCard = ({ stage }) => {
  const s = statusLabels[stage.status] || {
    label: stage.status || "Unknown",
    color: "bg-slate-100 text-slate-700",
  };

  return (
    <article className="rounded-xl bg-slate-50/60 px-4 py-3 text-xs shadow-inner shadow-slate-100 ring-1 ring-slate-100">
      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-900 shadow-sm shadow-slate-100">
              <Building2 className="h-3 w-3 text-primary" />
              {stage.entreprise}
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${s.color}`}
            >
              {s.label}
            </span>
            {stage.filiere?.name && (
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-primary">
                {stage.filiere.name}
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-600">
            {stage.sujet && (
              <span className="inline-flex items-center gap-1">
                <Briefcase className="h-3 w-3 text-slate-400" />
                <span>{stage.sujet}</span>
              </span>
            )}
            {stage.ville && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-slate-400" />
                <span>{stage.ville}</span>
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1">
              <CalendarRange className="h-3 w-3" />
              <span>
                {stage.date_debut || "N/A"} – {stage.date_fin || "N/A"}
              </span>
            </span>
          </div>
        </div>

        <div className="mt-2 flex shrink-0 flex-col items-end gap-1 md:mt-0">
          {stage.stagiaire && (
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-primary shadow-sm shadow-slate-200">
                <User className="h-3 w-3" />
              </div>
              <div className="text-right">
                <p className="text-[11px] font-semibold text-slate-800">
                  {stage.stagiaire.name}
                </p>
                <p className="text-[10px] text-slate-500">
                  {stage.stagiaire.email}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default StagesSection;
