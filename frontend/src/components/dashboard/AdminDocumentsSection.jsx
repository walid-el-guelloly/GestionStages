import React, { useEffect, useState } from "react";
import {
  FileText,
  User,
  Clock,
  CheckCircle2,
  AlertCircle,
  UploadCloud,
  Filter,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import {
  getAdminDocumentRequests,
  uploadAdminDocument,
} from "../../services/api";

const statusFilters = [
  { value: "", label: "All" },
  { value: "en_attente", label: "En attente" },
  { value: "en_traitement", label: "En traitement" },
  { value: "disponible", label: "Disponible" },
  { value: "refuse", label: "Refusée" },
];

const statusLabels = {
  en_attente: {
    label: "En attente",
    color: "bg-amber-50 text-amber-700",
  },
  en_traitement: {
    label: "En traitement",
    color: "bg-blue-50 text-blue-700",
  },
  disponible: {
    label: "Disponible",
    color: "bg-emerald-50 text-emerald-700",
  },
  refuse: {
    label: "Refusée",
    color: "bg-red-50 text-red-700",
  },
};

const typeLabels = {
  convention_stage: "Convention de stage",
  attestation_scolarite: "Attestation de scolarité",
  attestation_stage: "Attestation de stage",
  autre: "Autre document administratif",
};

const AdminDocumentsSection = () => {
  const { user, token } = useAuth();
  const roleSlug = user?.role?.slug;

  const [requests, setRequests] = useState([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [uploadingId, setUploadingId] = useState(null);

  useEffect(() => {
    const load = async () => {
      if (!token || roleSlug !== "admin") return;
      setLoading(true);
      setError("");
      try {
        const data = await getAdminDocumentRequests(token, page, statusFilter);
        setRequests(data.data || []);
        setLastPage(data.meta?.last_page || 1);
      } catch (err) {
        setError(err.message || "Failed to load document requests");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [token, roleSlug, page, statusFilter]);

  if (!user || roleSlug !== "admin") {
    return null;
  }

  const handleFileChange = async (requestId, event) => {
    const file = event.target.files?.[0];
    if (!file || !token) return;

    setUploadingId(requestId);
    try {
      const updated = await uploadAdminDocument(token, requestId, file);
      setRequests((prev) =>
        prev.map((r) => (r.id === updated.id ? updated : r))
      );
    } catch (err) {
      alert(err.message || "Failed to upload document");
    } finally {
      setUploadingId(null);
      event.target.value = ""; // reset input
    }
  };

  return (
    <section className="mt-10 rounded-2xl bg-white p-5 shadow-sm shadow-slate-200 ring-1 ring-slate-100">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-primaryLight text-white shadow-md shadow-blue-200">
            <FileText className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Document requests
            </h2>
            <p className="text-xs text-slate-500">
              Manage administrative document requests from students.
            </p>
          </div>
        </div>

        {/* Filtres de statut */}
        <div className="flex items-center gap-2 text-[11px] text-slate-600">
          <Filter className="h-3 w-3" />
          <div className="flex flex-wrap gap-1">
            {statusFilters.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => {
                  setPage(1);
                  setStatusFilter(f.value);
                }}
                className={`rounded-full px-2 py-0.5 ${
                  statusFilter === f.value
                    ? "bg-primary text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Liste */}
      <div className="mt-4 space-y-3">
        {loading && (
          <p className="text-xs text-slate-500">
            Loading document requests...
          </p>
        )}

        {error && !loading && (
          <div className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && requests.length === 0 && (
          <p className="text-xs text-slate-500">
            No document requests found for this filter.
          </p>
        )}

        {requests.map((req) => (
          <AdminRequestCard
            key={req.id}
            req={req}
            uploading={uploadingId === req.id}
            onFileChange={handleFileChange}
          />
        ))}
      </div>

      {/* Pagination */}
      {lastPage > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3 text-[11px] text-slate-600">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="rounded-full border border-slate-200 px-3 py-1 disabled:cursor-not-allowed disabled:opacity-50 hover:border-primary hover:text-primary"
          >
            Previous
          </button>
          <span>
            Page{" "}
            <span className="font-semibold text-slate-800">{page}</span> of{" "}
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

const AdminRequestCard = ({ req, uploading, onFileChange }) => {
  const s = statusLabels[req.status] || {
    label: req.status,
    color: "bg-slate-100 text-slate-700",
  };

  const typeLabel = typeLabels[req.type] || req.type;

  const created = new Date(req.created_at).toLocaleString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const processed = req.processed_at
    ? new Date(req.processed_at).toLocaleString("fr-FR", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  const isAvailable = req.status === "disponible" && !!req.file_path;

  return (
    <article className="rounded-xl bg-slate-50/60 px-4 py-3 text-xs shadow-inner shadow-slate-100 ring-1 ring-slate-100">
      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-slate-800 shadow-sm shadow-slate-100">
              <FileText className="h-3 w-3 text-primary" />
              {typeLabel}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${s.color}`}
            >
              {req.status === "en_attente" && <Clock className="h-3 w-3" />}
              {req.status === "disponible" && (
                <CheckCircle2 className="h-3 w-3" />
              )}
              {req.status === "refuse" && (
                <AlertCircle className="h-3 w-3" />
              )}
              {s.label}
            </span>
          </div>

          {req.message && (
            <p className="text-[11px] text-slate-600">
              {req.message}
            </p>
          )}

          <p className="text-[11px] text-slate-400">
            Requested on {created}
          </p>
          {processed && (
            <p className="text-[11px] text-slate-400">
              Processed on {processed}
            </p>
          )}
        </div>

        <div className="mt-2 flex shrink-0 flex-col items-end gap-2 md:mt-0">
          {req.stagiaire && (
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-primary shadow-sm shadow-slate-200">
                <User className="h-3 w-3" />
              </div>
              <div className="text-right">
                <p className="text-[11px] font-semibold text-slate-800">
                  {req.stagiaire.name}
                </p>
                <p className="text-[10px] text-slate-500">
                  {req.stagiaire.email}
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-col items-end gap-1 text-[11px]">
            <label className="block text-slate-500">
              Upload PDF response
            </label>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => onFileChange(req.id, e)}
              className="text-[10px]"
            />
            {uploading && (
              <span className="text-[10px] text-slate-400">
                Uploading...
              </span>
            )}
            {isAvailable && (
              <span className="text-[10px] text-emerald-600">
                A document is already available for download.
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default AdminDocumentsSection;