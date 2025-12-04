import PageHeader from "@/components/PageHeader";
import Link from "next/link";
import { situations, skills, getLinkedSkill } from "@/app/data/portfolioData";

export const metadata = {
  title: "Situations Professionnelles - Portfolio UFIP",
  description: "Mes situations professionnelles et expériences en entreprise",
};

export default function SituationsPage() {
  return (
    <div className="min-h-screen bg-grid-pattern py-12 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader
          title="Situations Professionnelles"
          subtitle="Découvrez les missions et projets concrets réalisés en entreprise qui valident mes compétences"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {situations.map((situation, index) => {
            const linkedSkill = getLinkedSkill(situation);

            return (
              <Link
                key={situation.id}
                href={`/situations/${situation.slug}`}
                className="animate-fade-in group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="h-full bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 hover:bg-slate-800 hover:border-slate-600 transition-all duration-300">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="w-12 h-12 bg-amber-400/10 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">💼</span>
                    </div>
                    {linkedSkill && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-slate-700/50 rounded-full text-xs text-slate-400">
                        <span>{linkedSkill.icon}</span>
                        <span className="truncate max-w-[150px]">
                          {linkedSkill.title}
                        </span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-amber-400 transition-colors">
                    {situation.title}
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 mb-4">
                    {situation.context.trim().substring(0, 200)}...
                  </p>

                  <div className="flex items-center text-amber-400 text-sm font-medium">
                    Voir le détail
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
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-12 p-6 bg-slate-800/50 border border-slate-700/50 rounded-xl">
          <h3 className="text-white font-medium mb-4">
            Compétences validées par situation
          </h3>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <Link
                key={skill.id}
                href={`/competences/${skill.slug}`}
                className="inline-flex items-center gap-2 px-3 py-2 bg-slate-700/50 hover:bg-slate-700 rounded-lg text-sm text-slate-300 hover:text-amber-400 transition-colors"
              >
                <span>{skill.icon}</span>
                <span>{skill.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
