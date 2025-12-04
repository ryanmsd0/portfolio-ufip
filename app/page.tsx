import Image from "next/image";
import { personalInfo, entreprise, ufip } from "@/app/data/portfolioData";

export default function Home() {
  return (
    <div className="min-h-screen bg-grid-pattern">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Photo */}
            <div className="relative animate-fade-in">
              <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-2xl overflow-hidden border-4 border-slate-700 shadow-2xl bg-slate-800 relative">
                <Image
                  src={personalInfo.photo}
                  alt={`${personalInfo.prenom} ${personalInfo.nom}`}
                  fill
                  className="object-cover"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-4 -right-4 w-64 h-64 lg:w-80 lg:h-80 border-4 border-amber-400/30 rounded-2xl -z-10" />
            </div>

            {/* Info */}
            <div className="text-center lg:text-left animate-fade-in animation-delay-200">
              <p className="text-amber-400 font-medium mb-2">Bienvenue sur mon portfolio</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                {personalInfo.prenom}{" "}
                <span className="text-amber-400">{personalInfo.nom}</span>
              </h1>
              <p className="text-xl text-slate-400 mb-6">{personalInfo.titre}</p>
              
              {/* Contact Info */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 text-sm text-slate-400">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-2 hover:text-amber-400 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {personalInfo.email}
                </a>
                <span className="hidden sm:inline text-slate-600">•</span>
                <a
                  href={`tel:${personalInfo.telephone}`}
                  className="flex items-center gap-2 hover:text-amber-400 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {personalInfo.telephone}
                </a>
              </div>

              {/* Social Links */}
              <div className="flex items-center justify-center lg:justify-start gap-4 mt-6">
                {personalInfo.linkedIn && (
                  <a
                    href={personalInfo.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-slate-800 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-700 transition-all"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>
                )}
                {personalInfo.github && (
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-slate-800 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-700 transition-all"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logos Section */}
      <section className="py-16 bg-slate-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-sm font-medium text-slate-500 uppercase tracking-wider mb-8">
            Formation & Entreprise
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-12 lg:gap-24">
            {/* Logo UFIP */}
            <div className="flex flex-col items-center gap-4 animate-fade-in animation-delay-300">
              <div className="w-32 h-32 bg-slate-800 rounded-xl border border-slate-700 flex items-center justify-center p-3">
                <Image
                  src={ufip.logo}
                  alt={ufip.nom}
                  width={100}
                  height={100}
                  className="object-contain"
                />
              </div>
              <span className="text-slate-400 text-sm">{ufip.description}</span>
            </div>

            {/* Separator */}
            <div className="hidden sm:block w-px h-24 bg-slate-700" />
            <div className="sm:hidden w-24 h-px bg-slate-700" />

            {/* Logo Entreprise */}
            <div className="flex flex-col items-center gap-4 animate-fade-in animation-delay-400">
              <div className="w-32 h-32 bg-slate-800 rounded-xl border border-slate-700 flex items-center justify-center p-3">
                <Image
                  src={entreprise.logo}
                  alt={entreprise.nom}
                  width={100}
                  height={100}
                  className="object-contain"
                />
              </div>
              <span className="text-slate-400 text-sm">{entreprise.nom}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white text-center mb-8">
            Explorer mon portfolio
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <QuickLink
              href="/competences"
              title="Compétences"
              description="Découvrez les compétences que j'ai développées"
              icon="🎯"
            />
            <QuickLink
              href="/situations"
              title="Situations Professionnelles"
              description="Mes expériences concrètes en entreprise"
              icon="💼"
            />
            <QuickLink
              href="/veille"
              title="Veille Technologique"
              description="Ma stratégie de veille et mes découvertes"
              icon="🔍"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function QuickLink({
  href,
  title,
  description,
  icon,
}: {
  href: string;
  title: string;
  description: string;
  icon: string;
}) {
  return (
    <a
      href={href}
      className="group p-6 bg-slate-800/50 border border-slate-700/50 rounded-xl hover:bg-slate-800 hover:border-amber-400/30 transition-all duration-300"
    >
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-white group-hover:text-amber-400 transition-colors mb-2">
        {title}
      </h3>
      <p className="text-slate-400 text-sm">{description}</p>
    </a>
  );
}
