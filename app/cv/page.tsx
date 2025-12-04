import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import { cv, personalInfo } from "@/app/data/portfolioData";

export const metadata = {
  title: "CV - Portfolio UFIP",
  description: "Mon curriculum vitae",
};

export default function CVPage() {
  return (
    <div className="min-h-screen bg-grid-pattern py-12 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader
          title="Mon CV"
          subtitle="Consultez mon curriculum vitae ou téléchargez-le au format PDF"
        />

        <div className="animate-fade-in">
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl overflow-hidden">
            {/* CV Preview */}
            <div className="aspect-[210/297] bg-slate-700/50 relative">
              <Image
                src={cv.image}
                alt={`CV de ${personalInfo.prenom} ${personalInfo.nom}`}
                fill
                className="object-contain"
              />
            </div>

            {/* Download Section */}
            <div className="p-6 bg-slate-800/80 border-t border-slate-700/50">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="text-white font-medium mb-1">
                    Télécharger mon CV
                  </h3>
                  <p className="text-slate-400 text-sm">
                    Format PDF • Mise à jour récente
                  </p>
                </div>
                <a
                  href={cv.pdfUrl}
                  download
                  className="inline-flex items-center gap-2 px-6 py-3 bg-amber-400 hover:bg-amber-500 text-slate-900 font-medium rounded-lg transition-colors"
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
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  Télécharger PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
