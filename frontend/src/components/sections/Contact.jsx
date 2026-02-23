import React from "react";
import { Mail, MessageSquare, User } from "lucide-react";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Pour l’instant on ne fait que bloquer le rechargement.
    // On branchera ça plus tard sur le backend (Laravel) si besoin.
  };

  return (
    <section id="contact" className="mt-24">
      <div className="grid gap-10 md:grid-cols-2 md:items-start">
        {/* Texte explicatif */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Contact & Support
          </h2>
          <p className="mt-3 text-sm text-slate-500">
            If you have questions about internship procedures, documentation, or
            platform access, our academic support team is here to help.
          </p>

          <ul className="mt-5 space-y-3 text-sm text-slate-600">
            <li className="flex items-start gap-2">
              <span className="mt-0.5 h-2 w-2 rounded-full bg-primary" />
              Guidance for students on internship declarations and reports.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5 h-2 w-2 rounded-full bg-primary" />
              Administrative help for document requests and approvals.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5 h-2 w-2 rounded-full bg-primary" />
              Technical support for accessing and using the Stagia platform.
            </li>
          </ul>
        </div>

        {/* Formulaire de contact */}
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