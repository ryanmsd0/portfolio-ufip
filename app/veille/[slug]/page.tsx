import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import { veilleItems } from "@/app/data/portfolioData";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return veilleItems.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const item = veilleItems.find((v) => v.slug === slug);
  
  if (!item) {
    return {
      title: "Veille non trouvée - Portfolio UFIP",
    };
  }

  return {
    title: `${item.titre} - Portfolio UFIP`,
    description: item.contexte.substring(0, 160),
  };
}

function StatusBadge({ statut }: { statut: "acceptee" | "refusee" | "en_cours" }) {
  const styles = {
    acceptee: "bg-green-400/10 text-green-400 border-green-400/20",
    refusee: "bg-red-400/10 text-red-400 border-red-400/20",
    en_cours: "bg-amber-400/10 text-amber-400 border-amber-400/20",
  };

  const labels = {
    acceptee: "✓ Proposition acceptée",
    refusee: "✗ Proposition refusée",
    en_cours: "⏳ En cours d'évaluation",
  };

  const descriptions = {
    acceptee: "Cette technologie/pratique a été retenue et mise en application",
    refusee: "Cette technologie/pratique n'a pas été retenue pour le moment",
    en_cours: "L'évaluation de cette technologie/pratique est en cours",
  };

  return (
    <div
      className={`p-4 rounded-xl border ${styles[statut]}`}
    >
      <div className="font-medium text-lg mb-1">{labels[statut]}</div>
      <div className="text-sm opacity-80">{descriptions[statut]}</div>
    </div>
  );
}

export default async function VeilleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = veilleItems.find((v) => v.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-grid-pattern py-12 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8 animate-fade-in">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link
                href="/veille"
                className="text-slate-400 hover:text-amber-400 transition-colors"
              >
                Veille
              </Link>
            </li>
            <li className="text-slate-600">/</li>
            <li className="text-slate-300 truncate max-w-[200px]">
              {item.titre}
            </li>
          </ol>
        </nav>

        <div className="animate-fade-in animation-delay-100">
          <PageHeader
            title={item.titre}
            subtitle={`Veille technologique • ${item.source}`}
          />
        </div>

        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-4 mb-8 animate-fade-in animation-delay-200">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/50 rounded-lg text-sm text-slate-400">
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
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            {new Date(item.date).toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/50 rounded-lg text-sm text-slate-400">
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
                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
              />
            </svg>
            {item.source}
          </div>
        </div>

        <div className="space-y-8">
          {/* Contexte */}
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
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Contexte
              </h2>
              <div className="prose-content text-slate-300 whitespace-pre-line">
                {item.contexte.trim()}
              </div>
            </div>
          </section>

          {/* Déroulé / Solution */}
          <section className="animate-fade-in animation-delay-400">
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
                Déroulé / Solution
              </h2>
              <div className="prose-content text-slate-300 whitespace-pre-line">
                {item.deroule.trim()}
              </div>
            </div>
          </section>

          {/* Captures d'écran / Illustrations */}
          {item.screenshots && item.screenshots.length > 0 && (
            <section className="animate-fade-in animation-delay-450">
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
                  Illustration
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {item.screenshots.map((src, i) => (
                    <div
                      key={src}
                      className="relative aspect-video rounded-lg overflow-hidden border border-slate-700 bg-slate-900"
                    >
                      <Image
                        src={src}
                        alt={`Illustration ${i + 1} - ${item.titre}`}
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
          <section className="animate-fade-in animation-delay-500">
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
              <div className="prose-content text-slate-300 whitespace-pre-line mb-6">
                {item.conclusion.trim()}
              </div>
              
              {/* Status */}
              <StatusBadge statut={item.statut} />
            </div>
          </section>

          {/* Navigation */}
          <nav className="flex justify-between pt-8 border-t border-slate-700/50 animate-fade-in animation-delay-600">
            <Link
              href="/veille"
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
              Retour à la veille
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}

