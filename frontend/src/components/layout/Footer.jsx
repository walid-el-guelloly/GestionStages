import React from "react";

const Footer = () => {
  return (
    <footer
      
      className="mt-24 border-t border-slate-200 bg-white py-8 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-primary text-white">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-4 w-4"
                fill="currentColor"
              >
                <path d="M2 9L12 4L22 9L12 14L2 9Z" />
                <rect x="7" y="14" width="10" height="2.5" rx="1.25" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-slate-900 dark:text-white">
              Stagia
            </span>
          </div>
          <p className="mt-2 text-xs">
            A dedicated platform to manage academic internships and connect
            students, supervisors, and administration.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-900 dark:text-white">
              Contact
            </h4>
            <p className="mt-2 text-xs">
              123 University Ave
              <br />
              Academic City
            </p>
            <p className="mt-1 text-xs">support@stagia.edu</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-900 dark:text-white">
              Links
            </h4>
            <ul className="mt-2 space-y-1 text-xs">
              <li>Internship Guidelines</li>
              <li>Faculty Portal</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-900 dark:text-white">
              Follow us
            </h4>
            <div className="mt-2 flex gap-2 text-xs">
              <span>LinkedIn</span>
              <span>Twitter</span>
              <span>Facebook</span>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-6 text-center text-[11px] text-slate-400 dark:text-slate-500">
        © {new Date().getFullYear()} Stagia Internship Management Platform. All
        rights reserved.
      </div>
    </footer>
  );
};

export default Footer;