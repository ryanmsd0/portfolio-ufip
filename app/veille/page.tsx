import PageHeader from "@/components/PageHeader";
import Link from "next/link";
import { veilleDefinition, veillePlanning, veilleItems } from "@/app/data/portfolioData";

export const metadata = {
  title: "Veille Technologique - Portfolio UFIP",
  description: "Ma stratégie de veille technologique et mes découvertes",
};

function StatusBadge({ statut }: { statut: "acceptee" | "refusee" | "en_cours" }) {
  const styles = {
    acceptee: "bg-green-400/10 text-green-400 border-green-400/20",
    refusee: "bg-red-400/10 text-red-400 border-red-400/20",
    en_cours: "bg-amber-400/10 text-amber-400 border-amber-400/20",
  };

  const labels = {
    acceptee: "Acceptée",
    refusee: "Refusée",
    en_cours: "En cours",
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${styles[statut]}`}
    >
      {labels[statut]}
    </span>
  );
}

export default function VeillePage() {
  return (
    <div className="min-h-screen bg-grid-pattern py-12 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader
          title="Veille Technologique"
          subtitle="Ma stratégie de veille et mes découvertes pour rester à jour dans le domaine de l'informatique"
        />

        <div className="space-y-12">
          {/* Definition */}
          <section className="animate-fade-in">
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-8">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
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
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
                Qu&apos;est-ce que la veille technologique ?
              </h2>
              <div className="prose-content text-slate-300 whitespace-pre-line">
                {veilleDefinition.trim()}
              </div>
            </div>
          </section>

          {/* Planning */}
          <section className="animate-fade-in animation-delay-200">
            <div className="bg-gradient-to-r from-amber-400/10 to-amber-600/5 border border-amber-400/20 rounded-xl p-8">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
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
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                Mon planning de veille
              </h2>
              <div className="prose-content text-slate-300 whitespace-pre-line">
                {veillePlanning.trim()}
              </div>
            </div>
          </section>

          {/* Veille Items */}
          <section className="animate-fade-in animation-delay-300">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <svg
                className="w-6 h-6 text-amber-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              Exemples de veille
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {veilleItems.map((item, index) => (
                <Link
                  key={item.id}
                  href={`/veille/${item.slug}`}
                  className="group"
                  style={{ animationDelay: `${(index + 4) * 100}ms` }}
                >
                  <div className="h-full bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 hover:bg-slate-800 hover:border-slate-600 transition-all duration-300">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="w-10 h-10 bg-amber-400/10 rounded-lg flex items-center justify-center">
                        <span className="text-xl">🔍</span>
                      </div>
                      <StatusBadge statut={item.statut} />
                    </div>

                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-amber-400 transition-colors">
                      {item.titre}
                    </h3>

                    <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                      <span className="flex items-center gap-1">
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                        {new Date(item.date).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </span>
                      <span>•</span>
                      <span>{item.source}</span>
                    </div>

                    <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 mb-4">
                      {item.contexte.trim().substring(0, 150)}...
                    </p>

                    <div className="flex items-center text-amber-400 text-sm font-medium">
                      Lire la suite
                      <svg
                        className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Tools */}
          <section className="animate-fade-in animation-delay-400">
            <h3 className="text-lg font-semibold text-white mb-4">
              Mes outils de veille
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { name: "Feedly", icon: "📰" },
                { name: "Twitter/X", icon: "🐦" },
                { name: "Dev.to", icon: "👩‍💻" },
                { name: "YouTube", icon: "▶️" },
                { name: "Reddit", icon: "🤖" },
                { name: "Newsletters", icon: "📧" },
                { name: "Podcasts", icon: "🎙️" },
                { name: "GitHub", icon: "🐙" },
              ].map((tool) => (
                <div
                  key={tool.name}
                  className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 text-center"
                >
                  <div className="text-2xl mb-2">{tool.icon}</div>
                  <div className="text-slate-300 text-sm">{tool.name}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

