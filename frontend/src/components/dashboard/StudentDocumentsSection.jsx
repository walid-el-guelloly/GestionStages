import React, { useEffect, useState } from "react";
import { FileText, Send, Download, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import {
  getMyDocumentRequests,
  createDocumentRequest,
  downloadDocumentRequest,
} from "../../services/api";

const typeOptions = [
  { value: "convention_stage", label: "Convention de stage" },
  { value: "attestation_scolarite", label: "Attestation de scolarité" },
  { value: "attestation_stage", label: "Attestation de stage" },
  { value: "autre", label: "Autre document administratif" },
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

const StudentDocumentsSection = () => {
  const { token } = useAuth();
  const [requests, setRequests] = useState([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");
  const [form, setForm] = useState({
    type: "convention_stage",
    message: "",
  });

  useEffect(() => {
    const load = async () => {
      if (!token) return;
      setLoading(true);
      setError("");
      try {
        const data = await getMyDocumentRequests(token, page);
        setRequests(data.data || []);
        setLastPage(data.meta?.last_page || 1);
      } catch (err) {
        setError(err.message || "Failed to load document requests");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [token, page]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!token) return;

    setCreating(true);
    setCreateError("");

    try {
      const newReq = await createDocumentRequest(token, form);
      if (page === 1) {
        setRequests((prev) => [newReq, ...prev]);
      }
      setForm({ type: "convention_stage", message: "" });
    } catch (err) {
      setCreateError(err.message || "Failed to create request");
    } finally {
      setCreating(false);
    }
  };

  const handleDownload = async (id) => {
    if (!token) return;
    try {
      const blob = await downloadDocumentRequest(token, id);
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank");
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch (err) {
      alert(err.message || "Failed to download document");
    }
  };

  return (
    <section className="mt-6 rounded-2xl bg-white p-5 shadow-sm shadow-slate-200 ring-1 ring-slate-100">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-primary">
          <FileText className="h-4 w-4" />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Administrative documents
          </h2>
          <p className="text-xs text-slate-500">
            Request internship-related administrative documents from the
            administration.
          </p>
        </div>
      </div>

      {/* Formulaire de création */}
      <div className="mt-4 rounded-xl bg-slate-50/70 p-4 text-xs text-slate-700 shadow-inner shadow-slate-100">
        <p className="text-[11px] font-medium text-slate-600">
          New request
        </p>
        <p className="mt-1 text-[11px] text-slate-500">
          Choose the type of document and add a short explanation if needed.
        </p>

        {createError && (
          <div className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
            {createError}
          </div>
        )}

        <form
          onSubmit={handleCreate}
          className="mt-3 flex flex-col gap-3 md:flex-row"
        >
          <div className="flex-1 space-y-2">
            <label
              htmlFor="type"
              className="mb-1 block text-[11px] font-medium text-slate-700"
            >
              Document type
            </label>
            <select
              id="type"
              name="type"
              value={form.type}
              onChange={handleFormChange}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none ring-primary/20 focus:border-primary focus:ring-2"
            >
              {typeOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <label
              htmlFor="message"
              className="mt-2 mb-1 block text-[11px] font-medium text-slate-700"
            >
              Message (optional)
            </label>
            <textarea
              id="message"
              name="message"
              rows={2}
              value={form.message}
              onChange={handleFormChange}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none ring-primary/20 focus:border-primary focus:ring-2"
              placeholder="Provide any additional information for the administration..."
            />
          </div>

          <div className="flex items-end md:w-40">
            <button
              type="submit"
              disabled={creating}
              className="inline-flex w-full items-center justify-center gap-1 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-blue-200 transition hover:-translate-y-[1px] hover:bg-primaryDark disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Send className="h-3 w-3" />
              {creating ? "Sending..." : "Send request"}
            </button>
          </div>
        </form>
      </div>

      {/* Liste des demandes */}
      <div className="mt-4 space-y-3">
        {loading && (
          <p className="text-xs text-slate-500">
            Loading your document requests...
          </p>
        )}

        {error && !loading && (
          <div className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && requests.length === 0 && (
          <p className="text-xs text-slate-500">
            You have not made any document requests yet.
          </p>
        )}

        {requests.map((req) => (
          <RequestCard key={req.id} req={req} onDownload={handleDownload} />
        ))}
      </div>

      {/* Pagination simple */}
      {lastPage > 1 && (
        <div className="mt-3 flex items-center justify-center gap-3 text-[11px] text-slate-600">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="rounded-full border border-slate-200 px-3 py-1 disabled:cursor-not-allowed disabled:opacity-50 hover:border-primary hover:text-primary"
          >
            Previous
          </button>
          <span>
            Page <span className="font-semibold text-slate-800">{page}</span>{" "}
            of <span className="font-semibold text-slate-800">{lastPage}</span>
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

const RequestCard = ({ req, onDownload }) => {
  const s = statusLabels[req.status] || {
    label: req.status,
    color: "bg-slate-100 text-slate-700",
  };

  const typeLabel =
    typeOptions.find((t) => t.value === req.type)?.label || req.type;

  const created = new Date(req.created_at).toLocaleString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const isAvailable = req.status === "disponible" && !!req.file_path;

  return (
    <article className="rounded-xl bg-slate-50/60 px-4 py-3 text-xs shadow-inner shadow-slate-100 ring-1 ring-slate-100">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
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
          <p className="mt-1 text-[11px] text-slate-600 line-clamp-2">
            {req.message || "No additional message provided."}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            Requested on {created}
          </p>
        </div>

        <div className="mt-1 flex shrink-0 items-center md:mt-0">
          {isAvailable ? (
            <button
              onClick={() => onDownload(req.id)}
              className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm shadow-blue-200 hover:-translate-y-[1px] hover:bg-primaryDark"
            >
              <Download className="h-3 w-3" />
              Download PDF
            </button>
          ) : (
            <span className="text-[11px] text-slate-400">
              Document not available yet.
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default StudentDocumentsSection;