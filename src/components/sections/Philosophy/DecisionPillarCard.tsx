
import type { DecisionPillar } from './types'

interface DecisionPillarCardProps {
  pillar: DecisionPillar
  index: number
}

export function DecisionPillarCard({
  pillar,
  index,
}: DecisionPillarCardProps) {
  const Icon = pillar.icon

  return (
    <li className="
      flex flex-col rounded-2xl
      border border-cream-300
      bg-cream-100 p-5 sm:p-6
    ">
      {/* Card heading */}
      <div className="flex items-center gap-3">
        <span
          className="
            shrink-0 font-mono font-bold
            text-forest-600
          "
          aria-hidden="true"
        >
          0{index + 1}
        </span>

        <h3 className="
          min-w-0 flex-1
          text-sm font-bold tracking-tight text-forest-900 whitespace-nowrap
        ">
          {pillar.title}
        </h3>

        <span className="shrink-0 text-forest-700">
          <Icon size={19} aria-hidden="true" />
        </span>
      </div>

      {/* Card description */}
      <p className="
        mt-4 grow pb-5
        text-sm leading-relaxed text-forest-600
      ">
        {pillar.detail}
      </p>

      {/* Why it matters */}
      <div className="border-t border-cream-300 pt-4">
        <p className="
          text-xs font-bold tracking-wider
          text-forest-700 uppercase
        ">
          Why it matters
        </p>

        <p className="
          mt-1.5 text-sm leading-relaxed
          text-forest-800
        ">
          {pillar.takeaway}
        </p>
      </div>
    </li>
  )
}
