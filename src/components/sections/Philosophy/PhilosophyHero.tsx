
import { ArrowDown, Compass } from 'lucide-react'

import { Container } from '../../ui/Container'

function ShotPatternIllustration() {
  return (
    <svg
      className="mx-auto w-full max-w-[480px] text-forest-500 lg:max-w-none"
      viewBox="0 0 480 340"
      fill="none"
      role="img"
      aria-labelledby="shot-pattern-title shot-pattern-description"
    >
      <title id="shot-pattern-title">
        Golf shot dispersion pattern
      </title>

      <desc id="shot-pattern-description">
        Concentric ellipses illustrate the natural dispersion
        pattern of a golfer's shots around an intended target.
      </desc>

      {/* Outer dispersion boundary */}
      <ellipse
        cx="258"
        cy="166"
        rx="175"
        ry="113"
        transform="rotate(-16 258 166)"
        stroke="currentColor"
        opacity=".24"
      />

      {/* Second dispersion boundary */}
      <ellipse
        cx="258"
        cy="166"
        rx="136"
        ry="87"
        transform="rotate(-16 258 166)"
        stroke="currentColor"
        opacity=".28"
      />

      {/* Third dispersion boundary */}
      <ellipse
        cx="258"
        cy="166"
        rx="94"
        ry="59"
        transform="rotate(-16 258 166)"
        stroke="currentColor"
        opacity=".32"
      />

      {/* Inner dispersion boundary */}
      <ellipse
        cx="258"
        cy="166"
        rx="49"
        ry="30"
        transform="rotate(-16 258 166)"
        stroke="currentColor"
        opacity=".38"
      />

      {/* Intended aim line */}
      <path
        d="M42 261 258 166 443 82"
        stroke="currentColor"
        strokeDasharray="4 5"
        opacity=".5"
      />

      {/* Target */}
      <circle
        cx="258"
        cy="166"
        r="5"
        fill="currentColor"
      />

      {/* Starting position */}
      <circle
        cx="42"
        cy="261"
        r="3"
        fill="currentColor"
        opacity=".6"
      />
    </svg>
  )
}

export function PhilosophyHero() {
  return (
    <section className="relative overflow-hidden border-b border-cream-300 bg-cream-100">

      {/* Background dot pattern */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-[radial-gradient(#1e3a2b_1px,transparent_1px)]
          bg-size-[24px_24px]
          opacity-10
        "
      />

      <Container>
        <div
          className="
            relative grid items-center
            gap-10 py-14
            lg:grid-cols-[1.05fr_1fr]
            lg:gap-16 lg:py-24
          "
        >

          {/* Text content */}
          <div>

            {/* Eyebrow */}
            <div
              className="
                inline-flex items-center gap-2
                rounded-full border border-sage-200
                bg-sage-100 px-3 py-1.5
                text-xs font-bold tracking-widest
                text-forest-800 uppercase
              "
            >
              <Compass size={15} aria-hidden="true" />

              <span>Our philosophy</span>
            </div>

            {/* Main heading */}
            <h1
              className="
                mt-5 max-w-xl
                text-4xl leading-tight
                font-extrabold tracking-tight
                text-forest-900
                sm:text-5xl lg:text-6xl
              "
            >
              Better golf starts with{' '}
              <em className="font-serif font-normal text-forest-600">
                better decisions.
              </em>
            </h1>

            {/* Description */}
            <p
              className="
                mt-5 max-w-lg
                text-base leading-relaxed
                text-forest-600
                sm:text-lg
              "
            >
              We coach the choices you make before you swing.
              Your shot pattern tells us where the ball tends
              to go. The course tells us which misses matter.
              Together, they give us a better way to pick a
              club and target.
            </p>

            {/* Decision framework link */}
            <a
              href="#analytics"
              className="
                mt-5 inline-flex min-h-11
                items-center gap-2
                text-sm font-bold text-forest-800
                underline decoration-sage-300
                underline-offset-4
                hover:decoration-current
              "
            >
              What informs our decisions

              <ArrowDown size={16} aria-hidden="true" />
            </a>

          </div>

          {/* Shot pattern illustration */}
          <div className="w-full">
            <ShotPatternIllustration />
          </div>

        </div>
      </Container>
    </section>
  )
}
