import React from "react";
import { BarChart3, FileText, Workflow } from "lucide-react";

const Features = () => {
  return (
    <section id="features" className="mt-24">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-900">
          Our Key Features
        </h2>
        <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-primary" />
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-500 sm:text-base">
          Everything you need to manage internships in one place. We bridge the
          gap between academic requirements and industry practices.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {/* Easy Tracking */}
        <div className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-200">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-primary">
            <BarChart3 className="h-5 w-5" />
          </div>
          <h3 className="text-base font-semibold text-slate-900">
            Easy Tracking
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Monitor student internship progress from declaration to final
            evaluation with clear status indicators.
          </p>
        </div>

        {/* Structured Workflow */}
        <div className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-200">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-primary">
            <Workflow className="h-5 w-5" />
          </div>
          <h3 className="text-base font-semibold text-slate-900">
            Structured Workflow
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Manage document requests, supervision, and deliverables in a single,
            centralized platform.
          </p>
        </div>

        {/* Secure Documents */}
        <div className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-200">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-primary">
            <FileText className="h-5 w-5" />
          </div>
          <h3 className="text-base font-semibold text-slate-900">
            Secure Documents
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Store internship agreements, reports, and certificates securely with
            full history and traceability.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;