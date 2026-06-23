interface SectionTitleProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <div className="max-w-2xl">
      <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#c7a45f]">{eyebrow}</p>
      <h2 className="mt-3 text-2xl font-normal tracking-tight text-white sm:text-3xl lg:text-4xl">{title}</h2>
      {description && (
        <p className="mt-4 text-xs leading-relaxed text-white/60 sm:text-sm lg:text-base">
          {description}
        </p>
      )}
    </div>
  );
}