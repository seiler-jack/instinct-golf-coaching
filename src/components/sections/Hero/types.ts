
export interface HeroButton {
  label: string
  href: string
  variant?: 'primary' | 'secondary'
}

export interface HeroStat {
  value: string
  label: string
}

export interface HeroProps {
  eyebrow?: string
  title: string
  accent?: string
  description?: string

  primaryButton?: HeroButton
  secondaryButton?: HeroButton

  supportingLabel?: string
  stats?: HeroStat[]

  showNeuralBackground?: boolean
  showDotPattern?: boolean
  showPanel?: boolean

  alignment?: 'left' | 'center'
  className?: string
}
