import Link from "next/link";

interface CardProps {
  title: string;
  description?: string;
  icon?: string;
  href?: string;
  children?: React.ReactNode;
}

export default function Card({ title, description, icon, href, children }: CardProps) {
  const content = (
    <div className="group bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 hover:bg-slate-800 hover:border-slate-600 transition-all duration-300">
      {icon && (
        <div className="text-4xl mb-4">{icon}</div>
      )}
      <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-amber-400 transition-colors">
        {title}
      </h3>
      {description && (
        <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
          {description}
        </p>
      )}
      {children}
      {href && (
        <div className="mt-4 flex items-center text-amber-400 text-sm font-medium">
          Voir détails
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
      )}
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}

