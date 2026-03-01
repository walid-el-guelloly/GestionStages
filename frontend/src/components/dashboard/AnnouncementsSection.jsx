import React, { useEffect, useState } from "react";
import {
  Megaphone,
  CalendarDays,
  Clock,
  Link2,
  Pencil,
  Trash2,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import {
  getAnnonces,
  createAnnonce,
  updateAnnonce,
  deleteAnnonce,
  getFilieres,
} from "../../services/api";

const AnnouncementsSection = () => {
  const { user, token } = useAuth();
  const roleSlug = user?.role?.slug;

  const canCreate = roleSlug === "admin" || roleSlug === "encadrant";
  const isEncadrant = roleSlug === "encadrant";
  const isAdmin = roleSlug === "admin";

  const [annonces, setAnnonces] = useState([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingCreate, setLoadingCreate] = useState(false);
  const [error, setError] = useState("");
  const [createError, setCreateError] = useState("");

  // Formulaire création
  const [titre, setTitre] = useState("");
  const [contenu, setContenu] = useState("");
  const [link, setLink] = useState("");

  // Audience encadrant : global / filière
  const [scope, setScope] = useState("global");

  // Audience admin : global / filière précise
  const [filieres, setFilieres] = useState([]);
  const [adminScope, setAdminScope] = useState("global");
  const [adminFiliereId, setAdminFiliereId] = useState("");

  // Charger annonces (avec pagination)
  useEffect(() => {
    const load = async () => {
      if (!token) return;
      try {
        setError("");
        setLoading(true);
        const data = await getAnnonces(token, page);
        setAnnonces(data.data || []);
        setLastPage(data.meta?.last_page || 1);
      } catch (err) {
        setError(err.message || "Failed to load announcements");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [token, page]);

  // Charger filières pour l'admin
  useEffect(() => {
    const loadFilieres = async () => {
      if (!token || !isAdmin) return;
      try {
        const data = await getFilieres(token);
        setFilieres(data);
      } catch {
        // on ne bloque pas le reste de l'UI si ça échoue
      }
    };

    loadFilieres();
  }, [token, isAdmin]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) return;

    setCreateError("");
    setLoadingCreate(true);

    try {
      let filiere_id = null;

      if (isEncadrant && scope === "filiere" && user.filiere_id) {
        filiere_id = user.filiere_id;
      }

      if (isAdmin) {
        if (adminScope === "filiere" && adminFiliereId) {
          filiere_id = Number(adminFiliereId);
        } else {
          filiere_id = null;
        }
      }

      const payload = {
        titre,
        contenu,
        link: link || null,
        filiere_id,
      };

      const newAnnonce = await createAnnonce(token, payload);

      // Si on est sur la page 1, on ajoute en haut de la liste
      if (page === 1) {
        setAnnonces((prev) => [newAnnonce, ...prev]);
      }
      setTitre("");
      setContenu("");
      setLink("");
      setScope("global");
      setAdminScope("global");
      setAdminFiliereId("");
    } catch (err) {
      setCreateError(err.message || "Failed to create announcement");
    } finally {
      setLoadingCreate(false);
    }
  };

  const handleDeleteAnnonce = async (id) => {
    if (!token) return;
    if (!window.confirm("Are you sure you want to delete this announcement?")) {
      return;
    }

    try {
      await deleteAnnonce(token, id);
      setAnnonces((prev) => prev.filter((a) => a.id !== id));
    } catch (err) {
      alert(err.message || "Failed to delete announcement");
    }
  };

  const handleUpdateAnnonce = async (id, updates) => {
    if (!token) return;
    try {
      const updated = await updateAnnonce(token, id, updates);
      setAnnonces((prev) =>
        prev.map((a) => (a.id === id ? updated : a))
      );
    } catch (err) {
      alert(err.message || "Failed to update announcement");
    }
  };

  if (!user) return null;

  return (
    <section className="mt-10">
      {/* Header de section */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-primaryLight text-white shadow-md shadow-blue-200">
            <Megaphone className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Internship announcements
            </h2>
            <p className="text-xs text-slate-500">
              Internship opportunities, important dates, and institutional
              messages.
            </p>
          </div>
        </div>
      </div>

      {/* Formulaire création (admin / encadrant) */}
      {canCreate && (
        <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm shadow-slate-200 ring-1 ring-slate-100">
          <h3 className="text-sm font-semibold text-slate-900">
            Publish a new announcement
          </h3>
          <p className="mt-1 text-[11px] text-slate-500">
            Share internship opportunities or important messages with students.
          </p>

          {createError && (
            <div className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
              {createError}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="mt-3 grid gap-3 md:grid-cols-2"
          >
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="titre"
                  className="mb-1 block text-xs font-medium text-slate-700"
                >
                  Title
                </label>
                <input
                  id="titre"
                  type="text"
                  required
                  value={titre}
                  onChange={(e) => setTitre(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-primary/20 focus:border-primary focus:ring-2"
                  placeholder="e.g. Internship opportunity at XYZ Company"
                />
              </div>

              <div>
                <label
                  htmlFor="link"
                  className="mb-1 block text-xs font-medium text-slate-700"
                >
                  Direct link (optional)
                </label>
                <input
                  id="link"
                  type="url"
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-primary/20 focus:border-primary focus:ring-2"
                  placeholder="https://..."
                />
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label
                  htmlFor="contenu"
                  className="mb-1 block text-xs font-medium text-slate-700"
                >
                  Content
                </label>
                <textarea
                  id="contenu"
                  required
                  rows={4}
                  value={contenu}
                  onChange={(e) => setContenu(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-primary/20 focus:border-primary focus:ring-2"
                  placeholder="Provide details about the internship or information..."
                />
              </div>

              {/* Audience encadrant */}
              {isEncadrant && user.filiere_id && (
                <div className="text-xs text-slate-600">
                  <span className="font-medium text-slate-700">
                    Audience:
                  </span>
                  <div className="mt-1 flex flex-wrap items-center gap-3">
                    <label className="inline-flex items-center gap-1">
                      <input
                        type="radio"
                        className="h-3 w-3"
                        checked={scope === "global"}
                        onChange={() => setScope("global")}
                      />
                      <span>All programmes (global)</span>
                    </label>
                    <label className="inline-flex items-center gap-1">
                      <input
                        type="radio"
                        className="h-3 w-3"
                        checked={scope === "filiere"}
                        onChange={() => setScope("filiere")}
                      />
                      <span>My programme only</span>
                    </label>
                  </div>
                </div>
              )}

              {/* Audience admin */}
              {isAdmin && (
                <div className="text-xs text-slate-600">
                  <span className="font-medium text-slate-700">
                    Audience:
                  </span>
                  <div className="mt-1 flex flex-col gap-2">
                    <label className="inline-flex items-center gap-1">
                      <input
                        type="radio"
                        className="h-3 w-3"
                        checked={adminScope === "global"}
                        onChange={() => setAdminScope("global")}
                      />
                      <span>All programmes (global)</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <label className="inline-flex items-center gap-1">
                        <input
                          type="radio"
                          className="h-3 w-3"
                          checked={adminScope === "filiere"}
                          onChange={() => setAdminScope("filiere")}
                        />
                        <span>Specific programme:</span>
                      </label>
                      <select
                        className="h-7 rounded-lg border border-slate-200 bg-white px-2 text-xs outline-none ring-primary/20 focus:border-primary focus:ring-2"
                        disabled={adminScope !== "filiere"}
                        value={adminFiliereId}
                        onChange={(e) => setAdminFiliereId(e.target.value)}
                      >
                        <option value="">Select...</option>
                        {filieres.map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loadingCreate}
                className="mt-1 inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-blue-200 transition hover:-translate-y-[1px] hover:bg-primaryDark disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loadingCreate ? "Publishing..." : "Publish announcement"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Liste des annonces */}
      <div className="mt-5 space-y-3">
        {loading && (
          <p className="text-xs text-slate-500">Loading announcements...</p>
        )}

        {error && !loading && (
          <div className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && annonces.length === 0 && (
          <p className="text-xs text-slate-500">
            No announcements available yet.
          </p>
        )}

        {annonces.map((annonce) => (
          <AnnonceCard
            key={annonce.id}
            annonce={annonce}
            currentUser={user}
            onUpdate={handleUpdateAnnonce}
            onDelete={handleDeleteAnnonce}
          />
        ))}
      </div>

      {/* Pagination */}
      {lastPage > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3 text-xs">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-slate-600 disabled:cursor-not-allowed disabled:opacity-50 hover:border-primary hover:text-primary"
          >
            <ChevronLeft className="h-3 w-3" />
            Prev
          </button>
          <span className="text-slate-500">
            Page <span className="font-semibold text-slate-800">{page}</span>{" "}
            of <span className="font-semibold text-slate-800">{lastPage}</span>
          </span>
          <button
            onClick={() => setPage((p) => Math.min(lastPage, p + 1))}
            disabled={page === lastPage}
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-slate-600 disabled:cursor-not-allowed disabled:opacity-50 hover:border-primary hover:text-primary"
          >
            Next
            <ChevronRight className="h-3 w-3" />
          </button>
        </div>
      )}
    </section>
  );
};

const AnnonceCard = ({ annonce, currentUser, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [showDetails, setShowDetails] = React.useState(false);
  const [editTitre, setEditTitre] = React.useState(annonce.titre);
  const [editContenu, setEditContenu] = React.useState(annonce.contenu);
  const [editLink, setEditLink] = React.useState(annonce.link || "");
  const [saving, setSaving] = React.useState(false);

  const dateStr = annonce.published_at || annonce.created_at;
  let formattedDate = "";
  let formattedTime = "";
  if (dateStr) {
    try {
      const d = new Date(dateStr);
      formattedDate = d.toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
      formattedTime = d.toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      formattedDate = dateStr;
    }
  }

  const isGlobal = annonce.filiere_id === null;
  const roleSlug = currentUser?.role?.slug;
  const isAdmin = roleSlug === "admin";
  const isAuthor =
    currentUser && annonce.auteur && currentUser.id === annonce.auteur.id;
  const canManage = isAdmin || isAuthor;

  const handleSave = async () => {
    setSaving(true);
    try {
      await onUpdate(annonce.id, {
        titre: editTitre,
        contenu: editContenu,
        link: editLink || null,
      });
      setIsEditing(false);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditTitre(annonce.titre);
    setEditContenu(annonce.contenu);
    setEditLink(annonce.link || "");
  };

  const showLink = annonce.link || editLink;

  return (
    <article className="rounded-2xl bg-white px-4 py-3 text-sm shadow-sm shadow-slate-100 ring-1 ring-slate-100">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          {isEditing ? (
            <>
              <input
                type="text"
                value={editTitre}
                onChange={(e) => setEditTitre(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-2 py-1 text-sm outline-none ring-primary/20 focus:border-primary focus:ring-2"
              />
              <textarea
                rows={3}
                value={editContenu}
                onChange={(e) => setEditContenu(e.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-200 px-2 py-1 text-xs outline-none ring-primary/20 focus:border-primary focus:ring-2"
              />
              <input
                type="url"
                value={editLink}
                onChange={(e) => setEditLink(e.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-200 px-2 py-1 text-xs outline-none ring-primary/20 focus:border-primary focus:ring-2"
                placeholder="Direct link (optional)"
              />
            </>
          ) : (
            <>
              <h3 className="text-sm font-semibold text-slate-900">
                {annonce.titre}
              </h3>
              <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                {annonce.contenu}
              </p>
            </>
          )}

          {/* Détails étendus */}
          {!isEditing && showDetails && (
            <div className="mt-2 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700">
              <p className="whitespace-pre-line">{annonce.contenu}</p>
              {showLink && (
                <a
                  href={showLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
                >
                  <Link2 className="h-3 w-3" />
                  Open related link
                </a>
              )}
            </div>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="h-3 w-3" />
              <span>{formattedDate}</span>
            </span>
            {formattedTime && (
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{formattedTime}</span>
              </span>
            )}
            {isGlobal ? (
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-primary">
                Global
              </span>
            ) : (
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                {annonce.filiere?.name || "Programme-specific"}
              </span>
            )}
            {!isEditing && (
              <button
                onClick={() => setShowDetails((v) => !v)}
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-2 py-0.5 text-[10px] text-slate-600 hover:border-primary hover:text-primary"
              >
                {showDetails ? "Hide details" : "View details"}
              </button>
            )}
          </div>
        </div>

        <div className="shrink-0 text-right">
          {annonce.auteur && (
            <>
              <p className="text-[11px] font-medium text-slate-700">
                {annonce.auteur.name}
              </p>
              <p className="text-[10px] text-slate-400">
                {annonce.auteur.role?.name}
              </p>
            </>
          )}

          {canManage && (
            <div className="mt-2 flex justify-end gap-1 text-[11px]">
              {isEditing ? (
                <>
                  <button
                    onClick={handleCancel}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-2 py-0.5 text-[10px] text-slate-600 hover:border-slate-400"
                  >
                    <X className="h-3 w-3" /> Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[10px] font-medium text-white hover:bg-primaryDark disabled:opacity-70"
                  >
                    {saving ? "Saving..." : "Save"}
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-2 py-0.5 text-[10px] text-slate-600 hover:border-primary hover:text-primary"
                  >
                    <Pencil className="h-3 w-3" /> Edit
                  </button>
                  <button
                    onClick={() => onDelete(annonce.id)}
                    className="inline-flex items-center gap-1 rounded-full border border-red-100 px-2 py-0.5 text-[10px] text-red-600 hover:border-red-300"
                  >
                    <Trash2 className="h-3 w-3" /> Delete
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default AnnouncementsSection;