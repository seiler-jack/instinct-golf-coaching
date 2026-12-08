
interface SectionHeaderProps {
  eyebrow?: string
  title: string
  accent?: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  accent,
  description,
  align = 'left',
  className = '',
}: SectionHeaderProps) {
  return (
    <div
      className={`
        max-w-3xl
        ${align === 'center' ? 'mx-auto text-center' : ''}
        ${className}
      `}
    >
      {eyebrow && (
        <p className="mb-4 font-mono text-xs uppercase tracking-widest text-forest-600">
          {eyebrow}
        </p>
      )}

      <h2 className="text-3xl font-bold tracking-tight text-forest-900 md:text-5xl">
        {title}

        {accent && (
          <span className="ml-2 font-serif font-normal italic text-forest-600">
            {accent}
          </span>
        )}
      </h2>

      {description && (
        <p className="mt-6 text-base leading-relaxed text-forest-600 md:text-lg">
          {description}
        </p>
      )}
    </div>
  )
}
