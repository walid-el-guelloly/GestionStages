import React, { useEffect, useState } from "react";
import { Megaphone, CalendarDays, Pencil, Trash2, X } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import {
  getAnnonces,
  createAnnonce,
  updateAnnonce,
  deleteAnnonce,
} from "../../services/api";

const AnnouncementsSection = () => {
  const { user, token } = useAuth();
  const roleSlug = user?.role?.slug;

  const canCreate = roleSlug === "admin" || roleSlug === "encadrant";
  const isEncadrant = roleSlug === "encadrant";

  const [annonces, setAnnonces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingCreate, setLoadingCreate] = useState(false);
  const [error, setError] = useState("");
  const [createError, setCreateError] = useState("");

  const [titre, setTitre] = useState("");
  const [contenu, setContenu] = useState("");
  const [scope, setScope] = useState("global"); // "global" ou "filiere"

  useEffect(() => {
    const load = async () => {
      if (!token) return;
      try {
        setError("");
        setLoading(true);
        const data = await getAnnonces(token);
        setAnnonces(data);
      } catch (err) {
        setError(err.message || "Failed to load announcements");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) return;

    setCreateError("");
    setLoadingCreate(true);

    try {
      let filiere_id = null;

      // Pour l'instant :
      // - Admin : annonces globales uniquement (filiere_id = null)
      // - Encadrant : peut choisir global ou sa propre filière
      if (isEncadrant && scope === "filiere" && user.filiere_id) {
        filiere_id = user.filiere_id;
      }

      const payload = {
        titre,
        contenu,
        filiere_id,
      };

      const newAnnonce = await createAnnonce(token, payload);

      // Ajouter en tête de liste
      setAnnonces((prev) => [newAnnonce, ...prev]);
      setTitre("");
      setContenu("");
      setScope("global");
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
      setAnnonces((prev) => prev.map((a) => (a.id === id ? updated : a)));
    } catch (err) {
      alert(err.message || "Failed to update announcement");
    }
  };

  if (!user) return null;

  return (
    <section className="mt-10">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-primary">
          <Megaphone className="h-4 w-4" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Announcements
          </h2>
          <p className="text-xs text-slate-500">
            Latest institutional and program-specific internship announcements.
          </p>
        </div>
      </div>

      {/* Formulaire création (admin / encadrant) */}
      {canCreate && (
        <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm shadow-slate-200">
          <h3 className="text-sm font-semibold text-slate-900">
            Publish a new announcement
          </h3>
          <p className="mt-1 text-[11px] text-slate-500">
            {roleSlug === "admin"
              ? "Global messages for all students and staff."
              : "Notify students in your programme or publish a global message."}
          </p>

          {createError && (
            <div className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
              {createError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-3 space-y-3 text-sm">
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
                placeholder="e.g. Internship information session"
              />
            </div>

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
                rows={3}
                value={contenu}
                onChange={(e) => setContenu(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-primary/20 focus:border-primary focus:ring-2"
                placeholder="Provide clear and concise information for students and staff..."
              />
            </div>

            {/* Choix de portée pour encadrant (global / filière) */}
            {isEncadrant && user.filiere_id && (
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                <span className="font-medium text-slate-700">Audience:</span>
                <label className="inline-flex items-center gap-1">
                  <input
                    type="radio"
                    className="h-3 w-3"
                    checked={scope === "global"}
                    onChange={() => setScope("global")}
                  />
                  <span>All filières (global)</span>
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
            )}

            <button
              type="submit"
              disabled={loadingCreate}
              className="mt-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-blue-200 transition hover:-translate-y-[1px] hover:bg-primaryDark disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loadingCreate ? "Publishing..." : "Publish announcement"}
            </button>
          </form>
        </div>
      )}

      {/* Liste des annonces */}
      <div className="mt-4 space-y-3">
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
    </section>
  );
};

const AnnonceCard = ({ annonce, currentUser, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [editTitre, setEditTitre] = React.useState(annonce.titre);
  const [editContenu, setEditContenu] = React.useState(annonce.contenu);
  const [saving, setSaving] = React.useState(false);

  const dateStr = annonce.published_at || annonce.created_at;
  let formattedDate = "";
  if (dateStr) {
    try {
      formattedDate = new Date(dateStr).toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "short",
        year: "numeric",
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
  };

  return (
    <article className="rounded-2xl bg-white px-4 py-3 text-sm shadow-sm shadow-slate-200">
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

          <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="h-3 w-3" />
              <span>{formattedDate}</span>
            </span>
            {isGlobal ? (
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-primary">
                Global
              </span>
            ) : (
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                {annonce.filiere?.name || "Programme-specific"}
              </span>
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
