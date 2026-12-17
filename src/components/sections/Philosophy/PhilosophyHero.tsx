
import { ArrowDown, Compass } from 'lucide-react'

import { Container } from '../../ui/Container'

function ShotPatternIllustration() {
  return (
    <svg
      className="mx-auto w-full max-w-[540px] text-forest-500"
      viewBox="0 0 480 340"
      fill="none"
      role="img"
      aria-labelledby="shot-pattern-title shot-pattern-description"
    >
      <title id="shot-pattern-title">
        Shot dispersion relative to distance
      </title>

      <desc id="shot-pattern-description">
        An irregular grouping of golf shots surrounded by
        a dispersion boundary, overlaid on subtle curved
        distance reference lines.
      </desc>

      {/* Distance reference arcs */}
      <g
        stroke="currentColor"
        strokeWidth="1"
        opacity=".16"
      >
        <path d="M12 42 Q240 8 468 42" />
        <path d="M12 100 Q240 66 468 100" />
        <path d="M12 158 Q240 124 468 158" />
        <path d="M12 216 Q240 182 468 216" />
        <path d="M12 274 Q240 240 468 274" />
      </g>

      {/* Vertical reference line */}
      <path
        d="M240 12 V328"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 5"
        opacity=".16"
      />

      {/* Distance labels */}
      <g
        fill="currentColor"
        fontSize="13"
        fontWeight="500"
        textAnchor="middle"
        opacity=".42"
      >
        <text x="240" y="37">170</text>
        <text x="240" y="95">160</text>
        <text x="240" y="153">150</text>
        <text x="240" y="211">140</text>
        <text x="240" y="269">130</text>
      </g>

      {/* Dispersion boundary */}
      <ellipse
        cx="250"
        cy="170"
        rx="150"
        ry="56"
        transform="rotate(16 250 170)"
        stroke="currentColor"
        strokeWidth="1.3"
        opacity=".32"
      />

      {/* Individual shot locations */}
      <g transform="translate(0 340) scale(1 -1)">
        <g fill="currentColor" opacity=".58">
          {/* Left-side cluster */}
          <circle cx="122" cy="204" r="2.5" />
          <circle cx="141" cy="213" r="2.5" />
          <circle cx="144" cy="182" r="2.5" />
          <circle cx="161" cy="197" r="2.5" />
          <circle cx="175" cy="214" r="2.5" />
          <circle cx="179" cy="183" r="2.5" />
          <circle cx="191" cy="194" r="2.5" />
          <circle cx="194" cy="158" r="2.5" />
          <circle cx="200" cy="224" r="2.5" />

          {/* Middle grouping */}
          <circle cx="211" cy="198" r="2.5" />
          <circle cx="219" cy="180" r="2.5" />
          <circle cx="235" cy="200" r="2.5" />
          <circle cx="235" cy="163" r="2.5" />
          <circle cx="255" cy="176" r="2.5" />
          <circle cx="259" cy="145" r="2.5" />
          <circle cx="277" cy="179" r="2.5" />

          {/* Right-side grouping */}
          <circle cx="284" cy="157" r="2.5" />
          <circle cx="304" cy="183" r="2.5" />
          <circle cx="307" cy="161" r="2.5" />
          <circle cx="311" cy="136" r="2.5" />
          <circle cx="330" cy="165" r="2.5" />
          <circle cx="335" cy="141" r="2.5" />
          <circle cx="349" cy="149" r="2.5" />
          <circle cx="349" cy="119" r="2.5" />
          <circle cx="366" cy="138" r="2.5" />
          <circle cx="381" cy="149" r="2.5" />

          {/* Isolated shots toward the edges */}
          <circle cx="121" cy="223" r="2.5" />
          <circle cx="267" cy="203" r="2.5" />
          <circle cx="203" cy="142" r="2.5" />
          <circle cx="310" cy="117" r="2.5" />
          <circle cx="381" cy="126" r="2.5" />
        </g>
      </g>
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
