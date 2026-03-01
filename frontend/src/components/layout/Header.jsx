import React from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap } from "lucide-react";

const Header = ({ activeSection = null, onNavigate }) => {
  const navigate = useNavigate();

  const navItems = [
    { id: "home", label: "Home" },
    { id: "features", label: "Features" },
    { id: "contact", label: "Contact" },
  ];

  const handleNavClick = (sectionId) => {
    if (onNavigate) {
      // Sur la landing, on fait juste un scroll interne
      onNavigate(sectionId);
    } else {
      // Depuis /login ou /dashboard, on renvoie vers la landing
      window.location.href = `/#${sectionId}`;
    }
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4">
        {/* Logo + nom Stagia */}
        <div
          className="flex cursor-pointer items-center gap-2"
          onClick={() => navigate("/")}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-primary text-white shadow-md shadow-blue-200">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold">Stagia</div>
            <div className="text-xs text-slate-500">
              Internship Management Platform
            </div>
          </div>
        </div>

        {/* Liens de navigation */}
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative pb-1 transition-colors ${
                  isActive
                    ? "text-primary"
                    : "text-slate-600 hover:text-primary"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 mx-auto h-[2px] w-7 rounded-full bg-primary" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Droite : langue + Login */}
        <div className="flex items-center gap-3">
          <button className="hidden rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-500 shadow-sm hover:border-primary hover:text-primary md:inline-flex">
            FR | EN
          </button>

          <button
            onClick={() => navigate("/register")}
            className="hidden rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition hover:-translate-y-[1px] hover:border-primary hover:text-primary md:inline-flex"
          >
            Register
          </button>

          <button
            onClick={() => navigate("/login")}
            className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition hover:-translate-y-[1px] hover:border-primary hover:text-primary"
          >
            Login
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
