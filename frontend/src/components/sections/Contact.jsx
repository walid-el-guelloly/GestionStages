import React from "react";
import {
  Mail,
  MessageSquare,
  User,
  Headphones,
  Users,
  FileText,
  Clock,
} from "lucide-react";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // On branchera plus tard sur le backend (Laravel).
  };

  return (
    <section id="contact" className="mt-24">
      <div className="grid gap-10 md:grid-cols-2 md:items-start">
        {/* Colonne gauche : texte plus pro / moderne */}
        <div>
          {/* Petit badge en haut */}
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-medium text-primary">
            <Headphones className="h-3 w-3" />
            <span>Academic support</span>
          </div>

          <h2 className="mt-3 text-2xl font-bold text-slate-900">
            Contact &amp; Support
          </h2>
          <p className="mt-3 text-sm text-slate-500">
            Our support team helps students, supervisors, and administrators
            with internship procedures, documentation, and platform access.
          </p>

          {/* “3 piliers” avec icônes */}
          <div className="mt-6 space-y-4 text-sm text-slate-600">
            <div className="flex gap-3">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-primary">
                <Users className="h-4 w-4" />
              </div>
              <div>
                <div className="font-medium">Student guidance</div>
                <p className="text-xs text-slate-500">
                  Orientation for internship declaration, journal writing, and
                  final report submission.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-primary">
                <FileText className="h-4 w-4" />
              </div>
              <div>
                <div className="font-medium">Administrative support</div>
                <p className="text-xs text-slate-500">
                  Help with official documents, internship agreements, and
                  validation workflows.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-primary">
                <MessageSquare className="h-4 w-4" />
              </div>
              <div>
                <div className="font-medium">Technical assistance</div>
                <p className="text-xs text-slate-500">
                  Support for accessing the Stagia platform and using all
                  features efficiently.
                </p>
              </div>
            </div>
          </div>

          {/* Infos pratiques : horaires et email */}
          <div className="mt-6 grid gap-3 text-xs text-slate-600 sm:grid-cols-2">
            <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-sm shadow-slate-200">
              <Clock className="h-4 w-4 text-primary" />
              <div>
                <div className="font-medium text-slate-800">
                  Office hours
                </div>
                <div className="text-[11px] text-slate-500">
                  Mon–Fri · 09:00–17:00
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-sm shadow-slate-200">
              <Mail className="h-4 w-4 text-primary" />
              <div>
                <div className="font-medium text-slate-800">
                  Support email
                </div>
                <div className="text-[11px] text-slate-500">
                  support@stagia.edu
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Colonne droite : formulaire (on garde la base mais léger polish) */}
        <div className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-200">
          <h3 className="text-base font-semibold text-slate-900">
            Send us a message
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            We usually respond within 1–2 business days.
          </p>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-sm">
            <div>
              <label
                htmlFor="name"
                className="mb-1 flex items-center gap-1 text-xs font-medium text-slate-700"
              >
                <User className="h-3 w-3" />
                Full name
              </label>
              <input
                id="name"
                type="text"
                required
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-primary/20 focus:border-primary focus:ring-2"
                placeholder="e.g. Alex Johnson"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-1 flex items-center gap-1 text-xs font-medium text-slate-700"
              >
                <Mail className="h-3 w-3" />
                Academic email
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
                htmlFor="message"
                className="mb-1 flex items-center gap-1 text-xs font-medium text-slate-700"
              >
                <MessageSquare className="h-3 w-3" />
                Your question
              </label>
              <textarea
                id="message"
                required
                rows={4}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-primary/20 focus:border-primary focus:ring-2"
                placeholder="Briefly describe your question or issue..."
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:-translate-y-[1px] hover:bg-primaryDark"
            >
              Send message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;