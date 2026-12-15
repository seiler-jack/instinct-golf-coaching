
import {
  ArrowRight,
  Check,
  type LucideIcon,
} from 'lucide-react'

export type CoachingTier = {
  number: string
  name: string
  eyebrow: string
  price: string
  cadence: string
  description: string
  outcome: string
  icon: LucideIcon
  features: string[]
  cta: string
  tone: 'light' | 'sage' | 'dark'
}

interface CoachingTierCardProps {
  tier: CoachingTier
  onSelectTier: (tier: string) => void
}

export function CoachingTierCard({
  tier,
  onSelectTier,
}: CoachingTierCardProps) {
  const {
    number,
    name,
    eyebrow,
    price,
    cadence,
    description,
    outcome,
    icon: Icon,
    features,
    cta,
    tone,
  } = tier

  const isDark = tone === 'dark'
  const isSage = tone === 'sage'

  return (
    <article
      className={`flex min-w-0 flex-col overflow-hidden rounded-3xl border ${
        isDark
          ? 'border-forest-700 bg-forest-900 text-cream-50 shadow-xl'
          : isSage
            ? 'border-sage-200 bg-sage-200/50 text-forest-900'
            : 'border-cream-300 bg-cream-100 text-forest-900'
      }`}
    >
      <div
        className={`border-b p-7 lg:min-h-[16.5rem] ${
          isDark ? 'border-forest-700' : 'border-cream-300'
        }`}
      >
        <div className="flex items-center justify-between">
          <span
            className={`grid size-11 place-items-center rounded-xl ${
              isDark
                ? 'bg-forest-700/0 text-sage-200'
                : isSage
                  ? 'bg-sage-200/0 text-forest-800'
                  : 'bg-cream-100/0 text-forest-800'
            }`}
          >
            <Icon size={21} aria-hidden="true" />
          </span>

          <span
            className={`font-mono text-xs ${
              isDark ? 'text-sage-300' : 'text-forest-500'
            }`}
          >
            {number}
          </span>
        </div>

        <p
          className={`mt-6 min-h-8 text-[11px] font-bold tracking-widest uppercase ${
            isDark ? 'text-sage-300' : 'text-forest-600'
          }`}
        >
          {eyebrow}
        </p>

        <h3 className="mt-1 text-3xl font-extrabold">
          {name}
        </h3>

        <div className="mt-5 flex items-end gap-2">
          <span className="font-mono text-4xl font-medium tracking-tight">
            {price}
          </span>

          <span
            className={`pb-1 text-xs ${
              isDark ? 'text-sage-300' : 'text-forest-600'
            }`}
          >
            {cadence}
          </span>
        </div>
      </div>

      <div className="flex grow flex-col p-7">
        <div className="min-h-[7rem]">
            <p
    className={`text-sm leading-relaxed ${
        isDark ? 'text-sage-200' : 'text-forest-700'
            }`}
            >
            {description}
            </p>
        </div>

        <div
          className={`mt-8 min-h-[140px] border-t pt-6 ${
            isDark ? 'border-forest-700' : 'border-cream-300'
          }`}
        >
          <p
            className={`font-mono text-[10px] font-medium tracking-[0.14em] uppercase ${
              isDark ? 'text-sage-300' : 'text-forest-600'
            }`}
          >
            What this gives you
          </p>
        
          <p className="mt-2 text-sm leading-relaxed">
            {outcome}
          </p>
        </div>

        <div
          className={`mt-8 mb-7 border-t pt-6 ${
            isDark ? 'border-forest-700' : 'border-cream-300'
          }`}
        >
          <p
            className={`text-[11px] font-bold tracking-wider uppercase ${
              isDark ? 'text-sage-300' : 'text-forest-600'
            }`}
          >
            Included
          </p>

          <ul className="mt-4 space-y-3">
            {features.map((feature) => (
              <li
                key={feature}
                className="flex gap-2.5 text-sm leading-relaxed"
              >
                <Check
                  className={`mt-0.5 size-4 shrink-0 ${
                    isDark ? 'text-sage-200' : 'text-forest-600'
                  }`}
                  aria-hidden="true"
                />

                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => onSelectTier(name)}
          className={`mt-auto inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold transition-colors ${
            isDark
              ? 'bg-sage-200 text-forest-900 hover:bg-white'
              : 'bg-forest-800 text-cream-50 hover:bg-forest-900'
          }`}
        >
          {cta}
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}
