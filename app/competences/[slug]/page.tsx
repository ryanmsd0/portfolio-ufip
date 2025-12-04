import { notFound } from "next/navigation";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { skills, getSkillBySlug, getLinkedSituation } from "@/app/data/portfolioData";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return skills.map((skill) => ({
    slug: skill.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const skill = getSkillBySlug(slug);
  
  if (!skill) {
    return {
      title: "Compétence non trouvée - Portfolio UFIP",
    };
  }

  return {
    title: `${skill.title} - Portfolio UFIP`,
    description: skill.description.substring(0, 160),
  };
}

export default async function CompetenceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const skill = getSkillBySlug(slug);

  if (!skill) {
    notFound();
  }

  // Récupérer la situation liée
  const linkedSituation = getLinkedSituation(skill);

  return (
    <div className="min-h-screen bg-grid-pattern py-12 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8 animate-fade-in">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link
                href="/competences"
                className="text-slate-400 hover:text-amber-400 transition-colors"
              >
                Compétences
              </Link>
            </li>
            <li className="text-slate-600">/</li>
            <li className="text-slate-300">{skill.title}</li>
          </ol>
        </nav>

        <div className="animate-fade-in animation-delay-100">
          <div className="flex items-start gap-4 mb-6">
            <div className="text-5xl">{skill.icon}</div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                {skill.title}
              </h1>
              <p className="text-slate-400">Compétence BTS SIO</p>
            </div>
          </div>
          <div className="h-1 w-24 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full mb-12" />
        </div>

        <div className="space-y-8">
          {/* Description */}
          <section className="animate-fade-in animation-delay-200">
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
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Description
              </h2>
              <div className="prose-content text-slate-300 whitespace-pre-line">
                {skill.description.trim()}
              </div>
            </div>
          </section>

          {/* Situation Professionnelle Associée */}
          {linkedSituation && (
            <section className="animate-fade-in animation-delay-300">
              <div className="bg-gradient-to-r from-amber-400/10 to-amber-600/10 border border-amber-400/20 rounded-xl p-8">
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
                      d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                    />
                  </svg>
                  Situation Professionnelle Associée
                </h2>
                <p className="text-slate-300 mb-6">
                  Cette compétence est validée par la situation professionnelle suivante :
                </p>
                
                {/* Bouton vers la situation */}
                <Link
                  href={`/situations/${linkedSituation.slug}`}
                  className="flex items-center gap-4 p-5 bg-slate-800/70 rounded-xl hover:bg-slate-800 transition-all group border border-slate-700/50 hover:border-amber-400/30"
                >
                  <div className="w-14 h-14 bg-amber-400/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <span className="text-3xl">💼</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white group-hover:text-amber-400 transition-colors">
                      {linkedSituation.title}
                    </h3>
                    <p className="text-slate-400 text-sm mt-1">
                      Cliquez pour voir le contexte, le déroulé et la conclusion
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-amber-400 font-medium">
                    <span className="hidden sm:inline">Voir la situation</span>
                    <svg
                      className="w-6 h-6 group-hover:translate-x-2 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </div>
                </Link>
              </div>
            </section>
          )}

          {/* Navigation */}
          <nav className="flex justify-between pt-8 border-t border-slate-700/50 animate-fade-in animation-delay-400">
            <Link
              href="/competences"
              className="flex items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Retour aux compétences
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}
