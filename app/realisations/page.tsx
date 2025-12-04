import PageHeader from "@/components/PageHeader";

export const metadata = {
  title: "Réalisations - Portfolio UFIP",
  description: "Mes réalisations et projets",
};

export default function RealisationsPage() {
  return (
    <div className="min-h-screen bg-grid-pattern py-12 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader
          title="Mes Réalisations"
          subtitle="Projets et travaux réalisés au cours de ma formation"
        />

        <div className="animate-fade-in">
          {/* Empty State */}
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-12 text-center">
            <div className="w-24 h-24 bg-slate-700/50 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-12 h-12 text-slate-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">
              Aucune réalisation pour la première année
            </h2>
            <p className="text-slate-400 max-w-md mx-auto mb-6">
              Cette section sera complétée au fur et à mesure de l&apos;avancement 
              de ma formation et de mes projets en entreprise.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-700/50 rounded-lg text-slate-400 text-sm">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Contenu à venir...
            </div>
          </div>

          {/* Future Projects Teaser */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-800/30 border border-slate-700/30 border-dashed rounded-xl p-6">
              <div className="w-10 h-10 bg-slate-700/50 rounded-lg flex items-center justify-center mb-4">
                <span className="text-xl">🌐</span>
              </div>
              <h3 className="text-white font-medium mb-2">Projets Web</h3>
              <p className="text-slate-500 text-sm">
                Applications et sites web développés
              </p>
            </div>
            <div className="bg-slate-800/30 border border-slate-700/30 border-dashed rounded-xl p-6">
              <div className="w-10 h-10 bg-slate-700/50 rounded-lg flex items-center justify-center mb-4">
                <span className="text-xl">🔧</span>
              </div>
              <h3 className="text-white font-medium mb-2">Projets Système</h3>
              <p className="text-slate-500 text-sm">
                Configurations et scripts d&apos;automatisation
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

