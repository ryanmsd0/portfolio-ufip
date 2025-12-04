import PageHeader from "@/components/PageHeader";
import Card from "@/components/Card";
import { skills } from "@/app/data/portfolioData";

export const metadata = {
  title: "Compétences - Portfolio UFIP",
  description: "Les compétences développées au cours de ma formation",
};

export default function CompetencesPage() {
  return (
    <div className="min-h-screen bg-grid-pattern py-12 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader
          title="Mes Compétences"
          subtitle="Découvrez les compétences que j'ai développées au cours de ma formation et de mon alternance"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div
              key={skill.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Card
                title={skill.title}
                description={skill.description.trim().substring(0, 150) + "..."}
                icon={skill.icon}
                href={`/competences/${skill.slug}`}
              />
            </div>
          ))}
        </div>

        {/* Info */}
        <div className="mt-12 p-6 bg-slate-800/50 border border-slate-700/50 rounded-xl">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-amber-400/10 rounded-lg flex items-center justify-center flex-shrink-0">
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
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-white font-medium mb-2">
                À propos des compétences
              </h3>
              <p className="text-slate-400 text-sm">
                Chaque compétence est associée à une situation professionnelle 
                qui démontre sa mise en pratique concrète en entreprise. 
                Cliquez sur &quot;Voir détails&quot; pour découvrir comment j&apos;ai 
                développé et validé chaque compétence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
