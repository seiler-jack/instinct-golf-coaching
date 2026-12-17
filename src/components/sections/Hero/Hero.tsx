
import {
  Activity,
  ArrowRight,
  GitBranch,
} from 'lucide-react'

import { Container } from '../../ui/Container'
import type { HeroProps } from './types'

function NeuralBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-30">
      <svg
        className="h-full w-full max-w-7xl"
        viewBox="0 0 1200 600"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        {/* Neural wave patterns */}
        <path
          d="M0,300 C200,180 350,420 500,280 C650,140 800,360 1000,220 C1100,150 1150,280 1200,300"
          stroke="#294D39"
          strokeWidth="2"
          strokeDasharray="6 6"
          className="animate-pulse"
        />

        <path
          d="M0,250 C180,350 320,150 520,310 C720,470 850,200 1050,340 C1150,380 1180,260 1200,250"
          stroke="#649678"
          strokeWidth="1.5"
          opacity="0.6"
        />

        {/* Neural connections */}
        <circle cx="200" cy="240" r="4" fill="#1E3A2B" />

        <line
          x1="200"
          y1="240"
          x2="350"
          y2="380"
          stroke="#497B5E"
          strokeWidth="1"
          opacity="0.4"
        />

        <circle cx="350" cy="380" r="6" fill="#294D39" />
        <circle
          cx="350"
          cy="380"
          r="12"
          stroke="#294D39"
          strokeWidth="1"
          opacity="0.3"
        />

        <circle cx="500" cy="280" r="5" fill="#1E3A2B" />

        <line
          x1="500"
          y1="280"
          x2="650"
          y2="180"
          stroke="#497B5E"
          strokeWidth="1"
          opacity="0.4"
        />

        <circle cx="650" cy="180" r="7" fill="#497B5E" />
        <circle
          cx="650"
          cy="180"
          r="16"
          stroke="#497B5E"
          strokeWidth="1"
          opacity="0.3"
        />

        <circle cx="800" cy="320" r="5" fill="#1E3A2B" />

        <line
          x1="800"
          y1="320"
          x2="1000"
          y2="220"
          stroke="#497B5E"
          strokeWidth="1"
          opacity="0.4"
        />

        <circle cx="1000" cy="220" r="6" fill="#294D39" />
      </svg>
    </div>
  )
}

export function Hero({
  eyebrow,
  title,
  accent,
  description,

  primaryButton,
  secondaryButton,

  supportingLabel,
  stats = [],

  showNeuralBackground = true,
  showDotPattern = true,
  showPanel = true,

  alignment = 'center',
  className = '',
}: HeroProps) {
  const isCentered = alignment === 'center'

  return (
    <section
      className={`
        relative isolate overflow-hidden
        bg-cream-50
        py-16 sm:py-20 lg:py-28
        ${className}
      `}
    >
      {/* Dot matrix background */}
      {showDotPattern && (
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12] bg-[radial-gradient(#1E3A2B_1.5px,transparent_1.5px)] [background-size:28px_28px]"
          aria-hidden="true"
        />
      )}

      {/* Neural background */}
      {showNeuralBackground && <NeuralBackground />}

      <Container>
        <div
          className={`
            relative z-10
            mx-auto max-w-5xl
            ${showPanel
              ? 'rounded-3xl border border-cream-300 bg-cream-100/90 p-6 shadow-xl backdrop-blur-md sm:p-12 lg:p-16'
              : 'py-8'
            }
            ${isCentered ? 'text-center' : 'text-left'}
          `}
        >
          {/* Decorative corner element */}
          {showPanel && (
            <div
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-forest-800/5 blur-2xl"
              aria-hidden="true"
            />
          )}

          {/* Eyebrow */}
          {eyebrow && (
            <div
              className={`
                relative mb-8 flex flex-wrap items-center gap-2
                rounded-full border border-sage-200
                bg-sage-200/50 px-4 py-2
                text-xs font-semibold uppercase tracking-wider text-forest-800
                ${isCentered ? 'mx-auto w-fit justify-center' : 'w-fit'}
              `}
            >
              <GitBranch size={14} />

              <span>{eyebrow}</span>

              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-forest-500 animate-status-blink"
                aria-hidden="true"
              />

              <span className="ml-1 font-mono text-xs font-bold tracking-wider text-forest-800">
                PLAY WITH PURPOSE. PLAY WITH CONFIDENCE.
              </span>

            </div>
          )}

          {/* Main heading */}
          <h1
            className={`
              relative text-4xl font-extrabold
              leading-[1.12] tracking-tight text-forest-900
              sm:text-5xl lg:text-6xl
              ${isCentered ? 'mx-auto' : ''}
              max-w-4xl
            `}
          >
            {title}

            {accent && (
              <>
                {' '}
                <span className="relative inline-block font-serif font-normal italic text-forest-600">
                  {accent}

                  {showPanel && (
                    <svg
                      className="absolute -bottom-2 left-0 h-3 w-full text-forest-500/40"
                      viewBox="0 0 100 20"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M0 15 Q 50 0, 100 15"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                    </svg>
                  )}
                </span>
              </>
            )}
          </h1>

          {/* Description */}
          {description && (
            <p
              className={`
                relative mt-8 max-w-2xl
                text-lg leading-relaxed text-forest-600
                sm:text-xl
                ${isCentered ? 'mx-auto' : ''}
              `}
            >
              {description}
            </p>
          )}

          {/* Supporting label */}
          {supportingLabel && (
            <div
              className={`
                relative mt-8 flex items-center gap-3
                ${isCentered ? 'justify-center' : 'justify-start'}
              `}
            >
              <div className="hidden h-px w-12 bg-sage-200 sm:block" />

              <div className="inline-flex items-center gap-2 rounded-md border border-cream-300 bg-cream-50 px-3 py-2 font-mono text-[11px] font-medium text-forest-800">
                <Activity size={14} className="text-forest-500" />
                {supportingLabel}
              </div>

              <div className="hidden h-px w-12 bg-sage-200 sm:block" />
            </div>
          )}

          {/* Action buttons */}
          {(primaryButton || secondaryButton) && (
            <div
              className={`
                relative mt-10 flex flex-col gap-4 pt-2
                sm:flex-row
                ${isCentered ? 'sm:justify-center' : 'sm:justify-start'}
              `}
            >
              {primaryButton && (
                <a
                  href={primaryButton.href}
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-forest-800 px-8 py-4 text-base font-semibold !text-cream-50 shadow-md transition-all hover:bg-forest-900 hover:shadow-lg sm:w-auto"
                >
                  <span>{primaryButton.label}</span>

                  <ArrowRight
                    size={20}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              )}

              {secondaryButton && (
                <a
                  href={secondaryButton.href}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-forest-600/30 px-7 py-4 text-base font-semibold text-forest-900 transition-colors hover:bg-cream-300/50 sm:w-auto"
                >
                  {secondaryButton.label}
                </a>
              )}
            </div>
          )}

          {/* Statistics */}
          {stats.length > 0 && (
            <div className="relative mt-12 grid grid-cols-1 gap-6 border-t border-cream-300 pt-8 sm:grid-cols-3 sm:gap-4">
              {stats.map((stat, index) => (
                <div
                  key={`${stat.label}-${index}`}
                  className={`
                    text-center
                    ${index > 0 ? 'sm:border-l sm:border-cream-300' : ''}
                  `}
                >
                  <div className="font-mono text-2xl font-semibold text-forest-900 sm:text-3xl">
                    {stat.value}
                  </div>

                  <div className="mt-2 text-[11px] font-medium uppercase tracking-wider text-forest-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
