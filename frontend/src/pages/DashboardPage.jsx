import React from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

const DashboardPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-2xl font-bold text-slate-900">
          Stagia Dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          This is a placeholder for the main dashboard. Later, this will show
          different views depending on the user role (Student, Supervisor,
          Administrator).
        </p>

        <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm shadow-slate-200">
          <p className="text-sm text-slate-500">
            Once authentication is implemented, you will be redirected here
            after a successful login. We will add:
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
            <li>Student: internship status, journal, document uploads.</li>
            <li>Supervisor: list of supervised students, journals, comments.</li>
            <li>Admin: statistics, document requests, user management.</li>
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DashboardPage;