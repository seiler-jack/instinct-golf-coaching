
import { Heart, GolfBall, Trophy } from 'lucide-react'
import { Container } from '../../ui/Container'
import {
  CoachingTierCard,
  type CoachingTier,
} from './CoachingTierCard'
import { useContactModal } from '../../forms/useContactModal'

const tiers: CoachingTier[] = [
  {
    number: '01',
    name: 'Golf Buddy',
    eyebrow: 'A place to talk golf',
    price: 'Free',
    cadence: 'Always',
    description:
      'Golf is better when you have someone in your corner. Send me the rounds you’re proud of, the holes you’d rather forget, and the questions that keep following you to the next tee.',
    outcome:
      'You’ll have a thoughtful golf buddy who understands the game and is happy to listen—without turning every conversation into a lesson.',
    icon: Heart,
    features: [
      'Answers to basic golf and strategy questions',
      'A place to celebrate personal bests and small wins',
      'Someone to commiserate with after the difficult rounds',
      'Casual conversations about your game and how it feels',
    ],
    cta: 'Meet your golf buddy',
    tone: 'light',
  },
  {
    number: '02',
    name: 'Weekend Warrior',
    eyebrow: 'Build your own decision system',
    price: '$39.99',
    cadence: 'per year',
    description:
      'For the golfer who wants to understand their real game—not the one perfect shot they remember. We’ll document your patterns, identify your tendencies, and turn the data into decisions you can repeat.',
    outcome:
      'The goal is self-sufficiency. You’ll leave with the fundamentals to assess a situation, choose a smart target, and become your own situational master.',
    icon: GolfBall,
    features: [
      'Everything in Golf Buddy',
      'Full dispersion analysis across the clubs that shape your scoring',
      'Clear documentation of your common misses and tendencies',
      'A practical framework for club selection, aim, and risk',
      'Guidance for reading new situations on your own',
    ],
    cta: 'Become a Weekend Warrior',
    tone: 'sage',
  },
  {
    number: '03',
    name: 'Club Champion',
    eyebrow: 'Ongoing strategy and swing support',
    price: '$79.99',
    cadence: 'per year',
    description:
      'For golfers who want a trusted second set of eyes as their game and schedule evolve. We’ll pair your shot-pattern strategy with course-specific planning and swing analysis that respects the way you play.',
    outcome:
      'You’ll arrive at unfamiliar courses with a plan, understand how your swing supports your strategy, and have ongoing help bringing the two into alignment.',
    icon: Trophy,
    features: [
      'Everything in Golf Buddy and Weekend Warrior',
      'Full strategy audits for any new courses you encounter',
      'Hole-by-hole planning around your actual shot patterns',
      'Swing video review and practical coaching feedback',
      'Analysis that aligns your swing with your playing style',
    ],
    cta: 'Play like a Club Champion',
    tone: 'dark',
  },
]

export function CoachingTiers() {
  const { openContactModal } = useContactModal()

  function handleSelectTier(tier: string) {
    openContactModal(`Coaching page — ${tier}`)
  }

  return (
    <section aria-labelledby="coaching-title">
      <Container className="py-12 lg:py-16">
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-widest text-forest-600 uppercase">
            Coaching, at your pace
          </p>

          <h1
            id="coaching-title"
            className="mt-3 text-4xl font-extrabold tracking-tight text-forest-900 sm:text-5xl"
          >
            Three ways to have Instinct in your corner.
          </h1>

          <p className="mt-4 text-base leading-relaxed text-forest-600 sm:text-lg">
            Start with a conversation or choose the level of analysis and ongoing
            support that fits your game.
          </p>
        </div>

        <div className="mt-9 grid items-stretch gap-5 lg:grid-cols-3">
          {tiers.map((tier) => (
            <CoachingTierCard
              key={tier.name}
              tier={tier}
              onSelectTier={handleSelectTier}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
