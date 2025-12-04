interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="mb-12">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
        {title}
      </h1>
      {subtitle && (
        <p className="text-lg text-slate-400 max-w-2xl">
          {subtitle}
        </p>
      )}
      <div className="mt-6 h-1 w-24 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full" />
    </div>
  );
}

