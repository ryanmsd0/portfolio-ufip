import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import { situations, getSituationBySlug, getLinkedSkill } from "@/app/data/portfolioData";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return situations.map((situation) => ({
    slug: situation.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const situation = getSituationBySlug(slug);
  
  if (!situation) {
    return {
      title: "Situation non trouvée - Portfolio UFIP",
    };
  }

  return {
    title: `${situation.title} - Portfolio UFIP`,
    description: situation.context.substring(0, 160),
  };
}

export default async function SituationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const situation = getSituationBySlug(slug);

  if (!situation) {
    notFound();
  }

  // Récupérer la compétence liée
  const linkedSkill = getLinkedSkill(situation);

  return (
    <div className="min-h-screen bg-grid-pattern py-12 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8 animate-fade-in">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link
                href="/situations"
                className="text-slate-400 hover:text-amber-400 transition-colors"
              >
                Situations Pro
              </Link>
            </li>
            <li className="text-slate-600">/</li>
            <li className="text-slate-300 truncate max-w-[200px]">
              {situation.title}
            </li>
          </ol>
        </nav>

        <div className="animate-fade-in animation-delay-100">
          <PageHeader
            title={situation.title}
            subtitle="Situation professionnelle réalisée en entreprise"
          />
        </div>

        <div className="space-y-8">
          {/* Contexte */}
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
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Contexte
              </h2>
              <div className="prose-content text-slate-300 whitespace-pre-line">
                {situation.context.trim()}
              </div>
            </div>
          </section>

          {/* Déroulé */}
          <section className="animate-fade-in animation-delay-300">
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
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                  />
                </svg>
                Déroulé
              </h2>
              <div className="prose-content text-slate-300 whitespace-pre-line">
                {situation.details.trim()}
              </div>
            </div>
          </section>

          {/* Captures d'écran (preuves) */}
          {situation.screenshots && situation.screenshots.length > 0 && (
            <section className="animate-fade-in animation-delay-350">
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
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  Preuves / Captures d&apos;écran
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {situation.screenshots.map((src, i) => (
                    <div
                      key={src}
                      className="relative aspect-video rounded-lg overflow-hidden border border-slate-700 bg-slate-900"
                    >
                      <Image
                        src={src}
                        alt={`Capture ${i + 1} - ${situation.title}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Conclusion */}
          <section className="animate-fade-in animation-delay-400">
            <div className="bg-gradient-to-r from-slate-800/80 to-slate-800/50 border border-slate-700/50 rounded-xl p-8">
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
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Conclusion
              </h2>
              <div className="prose-content text-slate-300 whitespace-pre-line">
                {situation.conclusion.trim()}
              </div>
            </div>
          </section>

          {/* Compétence Validée - Lien vers la compétence */}
          {linkedSkill && (
            <section className="animate-fade-in animation-delay-500">
              <div className="bg-gradient-to-r from-green-400/10 to-emerald-600/10 border border-green-400/20 rounded-xl p-8">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-green-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                    />
                  </svg>
                  Compétence Validée
                </h2>
                <p className="text-slate-300 mb-6">
                  Cette situation professionnelle valide la compétence suivante :
                </p>
                
                {/* Bouton vers la compétence */}
                <Link
                  href={`/competences/${linkedSkill.slug}`}
                  className="flex items-center gap-4 p-5 bg-slate-800/70 rounded-xl hover:bg-slate-800 transition-all group border border-slate-700/50 hover:border-green-400/30"
                >
                  <div className="w-14 h-14 bg-green-400/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <span className="text-3xl">{linkedSkill.icon}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white group-hover:text-green-400 transition-colors">
                      {linkedSkill.title}
                    </h3>
                    <p className="text-slate-400 text-sm mt-1">
                      Cliquez pour voir le détail de cette compétence
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-green-400 font-medium">
                    <span className="hidden sm:inline">Voir la compétence</span>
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
          <nav className="flex justify-between pt-8 border-t border-slate-700/50 animate-fade-in animation-delay-600">
            <Link
              href="/situations"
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
              Retour aux situations
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}
