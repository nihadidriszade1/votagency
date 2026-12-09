interface SectionHeadingProps {
  badge?: string;
  title: string;
  highlightedText?: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeading({
  badge,
  title,
  highlightedText,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <div className={`mb-16 ${isCenter ? 'text-center max-w-2xl mx-auto' : 'text-left'} ${className}`}>
      {badge && (
        <span className="mono-pill mb-5">
          {badge}
        </span>
      )}
      
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white leading-[1.05] tracking-tight">
        {title} {highlightedText && <span className="vurgu text-white">{highlightedText}</span>}
      </h2>
      
      {description && (
        <p className={`text-boz text-base sm:text-lg mt-5 leading-relaxed ${
          isCenter ? 'mx-auto' : 'max-w-xl'
        }`}>
          {description}
        </p>
      )}
    </div>
  );
}
