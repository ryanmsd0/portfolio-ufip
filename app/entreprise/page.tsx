import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import { entreprise } from "@/app/data/portfolioData";

export const metadata = {
  title: "Entreprise - Portfolio UFIP",
  description: "Présentation de mon entreprise d'accueil et de mes missions en alternance",
};

export default function EntreprisePage() {
  return (
    <div className="min-h-screen bg-grid-pattern py-12 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader
          title="Mon Entreprise"
          subtitle="Découvrez l'entreprise qui m'accueille en alternance et les missions qui me sont confiées"
        />

        <div className="space-y-12">
          {/* Section Entreprise */}
          <section className="animate-fade-in">
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-8">
              <div className="flex items-start gap-6 mb-6">
                {/* Logo entreprise */}
                <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center flex-shrink-0 p-3 border border-slate-700">
                  <Image
                    src={entreprise.logo}
                    alt={`Logo ${entreprise.nom}`}
                    width={80}
                    height={80}
                    className="object-contain w-full h-full"
                  />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    {entreprise.nom}
                  </h2>
                  <p className="text-slate-400 text-sm">
                    Entreprise d&apos;accueil en alternance
                  </p>
                </div>
              </div>

              <div className="prose-content text-slate-300 whitespace-pre-line">
                {entreprise.description.trim()}
              </div>
            </div>
          </section>

          {/* Section Missions */}
          <section className="animate-fade-in animation-delay-200">
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-amber-400/10 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-amber-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-white">Mes Missions</h2>
              </div>

              <div className="prose-content text-slate-300 whitespace-pre-line">
                {entreprise.missions.trim()}
              </div>
            </div>
          </section>

          {/* Key Points */}
          <section className="animate-fade-in animation-delay-300">
            <h3 className="text-lg font-semibold text-white mb-4">
              Points clés de mon alternance
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-amber-400 mb-2">3 jours</div>
                <div className="text-slate-400 text-sm">Par semaine en entreprise</div>
              </div>
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-amber-400 mb-2">23h</div>
                <div className="text-slate-400 text-sm">Par semaine</div>
              </div>
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-amber-400 mb-2">UFIP</div>
                <div className="text-slate-400 text-sm">Centre de formation</div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

