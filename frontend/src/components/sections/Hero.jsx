import React from "react";

const heroImageUrl =
  "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800";

const Hero = () => {
  return (
    <section
      id="home"
      className="grid gap-12 md:grid-cols-2 md:items-center"
    >
      {/* Colonne gauche : texte */}
      <div>
        <div className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
          Academic Excellence
        </div>

        <h1 className="mt-5 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl md:text-5xl">
          Manage your academic{" "}
          <span className="bg-gradient-to-r from-primary to-primaryLight bg-clip-text text-transparent">
            internships
          </span>{" "}
          easily
        </h1>

        <p className="mt-4 max-w-xl text-sm text-slate-500 sm:text-base">
          A centralized platform for students, faculty, and administration to
          manage the entire internship lifecycle — from application to final
          evaluation.
        </p>

        {/* Boutons */}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button className="rounded-full bg-primary px-7 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-[1px] hover:bg-primaryDark">
            Get Started Now
          </button>

          {/* View more -> section suivante */}
          <a
            href="#features"
            className="rounded-full border border-slate-200 bg-white px-7 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-primary hover:text-primary"
          >
            View more
          </a>
        </div>
      </div>

      {/* Colonne droite : image + Partnered Companies */}
      <div className="flex items-center justify-center md:justify-end">
        <div className="relative w-full max-w-md">
          <div className="overflow-hidden rounded-[2rem] bg-slate-900 shadow-2xl shadow-blue-300/40">
            <img
              src={heroImageUrl}
              alt="Students collaborating during an internship"
              className="h-64 w-full object-cover sm:h-72"
            />
          </div>

          {/* Carte Partnered Companies en bas à gauche */}
          <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-xs shadow-lg shadow-slate-300">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-primary">
              <span className="text-sm font-bold">500+</span>
            </div>
            <div className="leading-tight">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Partnered Companies
              </div>
              <div className="text-[11px] text-slate-600">
                Trusted by universities and industry leaders
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;