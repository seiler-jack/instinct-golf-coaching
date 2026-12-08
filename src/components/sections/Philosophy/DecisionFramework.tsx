
import {
  Diff,
  ListChecks,
  Target,
  Wind,
} from 'lucide-react'

import { Container } from '../../ui/Container'
import { DecisionPillarCard } from './DecisionPillarCard'
import type { DecisionPillar } from './types'

const pillars: DecisionPillar[] = [
  {
    icon: Target,
    title: 'Your shot pattern',
    detail:
      'We track carry distance and how far shots finish left or right, including the misses. That spread is your dispersion.',
    takeaway:
      'Pick a club and target that fit your usual shots, not just the one you caught perfectly.',
  },
  {
    icon: Wind,
    title: 'The shot in front of you',
    detail:
      'We account for wind, elevation, slope and lie. A clean 150-yard shot is a different proposition from the same yardage out of rough.',
    takeaway:
      'Choose a club for the carry you can count on today, not the number you hit on the range.',
  },
  {
    icon: Diff,
    title: 'The cost of a miss',
    detail:
      'We compare the upside of attacking with the likely cost of missing. A longer putt, a bunker shot and a penalty drop don’t cost the same.',
    takeaway:
      'Be aggressive when the likely misses are playable. Give yourself room when they aren’t.',
  },
  {
    icon: ListChecks,
    title: 'A routine you can repeat',
    detail:
      'We turn the analysis into three questions: What’s my carry? Where can I miss? What’s my target?',
    takeaway:
      'Make the decision before you step in, then commit. Review the choice separately from the result.',
  },
]

export function DecisionFramework() {
  return (
    <section
      id="analytics"
      aria-labelledby="analytics-title"
    >
      <Container>
        <div className="py-14 lg:py-20">

          {/* Section heading */}
          <div className="max-w-2xl">
            <p className="
              font-mono text-xs font-bold
              tracking-widest text-forest-600 uppercase
            ">
              The decision framework
            </p>

            <h2
              id="analytics-title"
              className="
                mt-3 text-3xl font-extrabold
                tracking-tight text-forest-900
                sm:text-4xl
              "
            >
              What we use, and why
            </h2>

            <p className="
              mt-3 leading-relaxed text-forest-600
            ">
              Four inputs help us turn shot data into a plan
              you can actually use on the course.
            </p>
          </div>

          {/* Decision cards */}
          <ul className="
            mt-8 grid gap-4
            sm:grid-cols-2 lg:grid-cols-4
          ">
            {pillars.map((pillar, index) => (
              <DecisionPillarCard
                key={pillar.title}
                pillar={pillar}
                index={index}
              />
            ))}
          </ul>

        </div>
      </Container>
    </section>
  )
}
