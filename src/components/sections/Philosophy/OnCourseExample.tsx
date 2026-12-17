
import { ArrowRight } from 'lucide-react'

import { Container } from '../../ui/Container'

const centerAim = 184
const flagAim = 288
const aimY = 104
const dispersionScale = 1.38

const dispersion = {
  rx: 60 * dispersionScale,
  ry: 34 * dispersionScale,
}

const shots = [
  [140, 98],
  [153, 119],
  [158, 83],
  [164, 103],
  [174, 130],
  [179, 93],
  [184, 115],
  [190, 75],
  [200, 110],
  [207, 94],
  [216, 123],
  [221, 108],
  [231, 96],
].map(([x, y]) => [
  (x - centerAim) * dispersionScale,
  aimY + (y - aimY) * dispersionScale,
])

const waterEdge =
  'M351 0c-13 39-33 57-29 88 5 35 25 48 24 78-1 32 15 48 27 61 8 9 16 19 19 33h48V0Z'

function dispersionAt(aimX: number) {
  return {
    ...dispersion,
    cx: aimX,
    cy: aimY,
    transform: `rotate(8 ${aimX} ${aimY})`,
  }
}

function ApproachDiagram() {
  const flagPattern = dispersionAt(flagAim)

  return (
    <figure className="
      overflow-hidden rounded-3xl
      border border-cream-300
      bg-cream-50 shadow-sm
    ">
      {/* Diagram heading */}
      <div className="
        flex flex-wrap items-center justify-between
        gap-2 border-b border-cream-300
        px-5 py-4 sm:px-6
      ">
        <span className="text-sm font-bold text-forest-900">
          Approach shot · overhead view
        </span>

        <span className="
          rounded-full bg-sage-100
          px-2.5 py-1 font-mono
          text-xs text-forest-800
        ">
          Illustrative only
        </span>
      </div>

      {/* Golf course illustration */}
      <div className="bg-sage-100">
        <svg
          className="block w-full"
          viewBox="0 0 440 260"
          fill="none"
          role="img"
          aria-labelledby="approach-title approach-description"
        >
          <title id="approach-title">
            Two aim lines, the same shot pattern
          </title>

          <desc id="approach-description">
            The dashed line aims at the flag and shifts
            the shot pattern right. Hatching and outlined
            dots show misses in water. The solid line aims
            toward the center, keeping the same pattern
            clear of water.
          </desc>

          <defs>
            <pattern
              id="course-grid"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx="10"
                cy="10"
                r="1"
                fill="#649678"
                opacity=".35"
              />
            </pattern>

            <pattern
              id="water-ripples"
              width="62"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M5 10q5-3 10 0t10 0m10 13q5-3 10 0t10 0"
                fill="none"
                stroke="#d4e8e5"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity=".8"
              />
            </pattern>

            <pattern
              id="water-overlap"
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <path
                d="M0 0v7"
                stroke="#873d29"
                strokeWidth="3"
              />
            </pattern>

            <clipPath id="pond-shore">
              <path d={waterEdge} />
            </clipPath>
          </defs>

          {/* Course background */}
          <rect
            width="440"
            height="260"
            fill="url(#course-grid)"
          />

          {/* Fairway */}
          <path
            d="M108 260c4-49 38-79 56-109 18-29 82-37 100-5 19 33 4 75 32 114Z"
            fill="#d4e4d7"
          />

          {/* Green */}
          <path
            d="M94 93c7-42 65-60 124-59 53 0 99 23 104 59 6 39-28 74-78 80-32 4-57-12-88-8-33 3-69-31-62-72Z"
            fill="#aecbb1"
            stroke="#649678"
            strokeWidth="2"
          />

          {/* Water */}
          <path
            d={waterEdge}
            fill="#71a2ad"
            stroke="#4e7e87"
            strokeWidth="2"
          />

          <path
            d={waterEdge}
            fill="url(#water-ripples)"
          />

          <path
            d="M365 0c-12 36-31 59-26 86 6 31 22 43 22 77-1 29 15 52 26 64"
            fill="none"
            stroke="#b5d5d6"
            strokeWidth="2"
          />

          {/* Flag-target dispersion */}
          <ellipse
            {...flagPattern}
            fill="#d9ac91"
            fillOpacity=".38"
          />

          {/* Highlight dispersion overlapping water */}
          <g clipPath="url(#pond-shore)">
            <ellipse
              {...flagPattern}
              fill="#f6dac6"
            />

            <ellipse
              {...flagPattern}
              fill="url(#water-overlap)"
            />
          </g>

          {/* Center-target dispersion */}
          <ellipse
            {...dispersionAt(centerAim)}
            fill="#e3ede7"
            fillOpacity=".7"
            stroke="#294d39"
            strokeWidth="2"
          />

          {/* Flag-target dispersion outline */}
          <ellipse
            {...flagPattern}
            fill="none"
            stroke="#873d29"
            strokeWidth="2.5"
            strokeDasharray="6 5"
          />

          {/* Aim lines */}
          <path
            d="M216 232 288 104"
            stroke="#873d29"
            strokeWidth="2.5"
            strokeDasharray="6 5"
          />

          <path
            d="M216 232 184 104"
            stroke="#294d39"
            strokeWidth="2.5"
          />

          {/* Center-target shot positions */}
          {shots.map(([x, y], index) => (
            <circle
              key={`center-${index}`}
              cx={centerAim + x}
              cy={y}
              r="3"
              fill="#36634a"
            />
          ))}

          {/* Flag-target shot positions */}
          {shots.map(([x, y], index) => (
            <circle
              key={`flag-${index}`}
              cx={flagAim + x}
              cy={y}
              r="3"
              fill="#873d29"
            />
          ))}

          {/* Highlight shots that land in water */}
          <g clipPath="url(#pond-shore)">
            {shots.map(([x, y], index) => (
              <circle
                key={`water-${index}`}
                cx={flagAim + x}
                cy={y}
                r="4.8"
                fill="#873d29"
                stroke="#fdfaf5"
                strokeWidth="1.8"
              />
            ))}
          </g>

          {/* Center target */}
          <circle
            cx="184"
            cy="104"
            r="7"
            fill="#fdfaf5"
            stroke="#294d39"
            strokeWidth="2"
          />

          <circle
            cx="184"
            cy="104"
            r="2.5"
            fill="#294d39"
          />

          {/* Starting position */}
          <circle
            cx="216"
            cy="232"
            r="5"
            fill="#fdfaf5"
            stroke="#294d39"
            strokeWidth="2"
          />

          {/* Flag */}
          <path
            d="M288 104V65l24 8-24 8"
            fill="#fdfaf5"
            stroke="#14281e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Diagram legend */}
      <figcaption className="
        flex flex-wrap gap-x-5 gap-y-2
        border-t border-cream-300
        px-5 py-4 text-sm text-forest-800
        sm:px-6
      ">
        <span className="flex items-center gap-2">
          <span className="w-5 border-t-2 border-forest-700" />
          Aim toward center
        </span>

        <span className="flex items-center gap-2">
          <span className="
            w-5 border-t-2
            border-dashed border-[#873d29]
          " />
          Aim at the flag
        </span>

        <span className="flex items-center gap-2">
          <span className="
            h-3 w-5 rounded-sm
            border border-[#873d29]
            bg-[repeating-linear-gradient(135deg,#f6dac6_0_3px,#873d29_3px_4px)]
          " />
          Misses in water
        </span>
      </figcaption>
    </figure>
  )
}

export function OnCourseExample() {
  return (
    <section
      aria-labelledby="example-title"
      className="border-t border-cream-300 bg-cream-100"
    >
      <Container>
        <div className="
          grid items-center gap-8
          py-14 lg:grid-cols-[1fr_1.15fr]
          lg:gap-16 lg:py-16
        ">

          {/* Explanation */}
          <div>
            <p className="
              font-mono text-xs font-bold
              tracking-widest text-forest-600 uppercase
            ">
              On the course
            </p>

            <h2
              id="example-title"
              className="
                mt-3 max-w-md text-3xl
                font-extrabold tracking-tight
                text-forest-900 sm:text-4xl
              "
            >
              Same swing. Different target.
            </h2>

            <div className="
              mt-5 space-y-4
              leading-relaxed text-forest-700
            ">
              <p>
                The point isn't to hit a perfect shot. It's to make a
                better decision with the shot you have. Your shot
                pattern doesn't change just because the target does.
                Understanding where your ball tends to go helps you
                choose targets that give your misses room to be misses,
                rather than mistakes that cost you strokes.
              </p>

              <p>
                <strong className="text-forest-900">
                  Aim at the flag
                </strong>{' '}
                and a good shot might leave a shorter putt. But your
                normal pattern brings the water into play. The
                potential reward comes with a greater chance of a
                costly miss.
              </p>

              <p>
                <strong className="text-forest-900">
                  Aim toward the center
                </strong>{' '}
                and the same pattern has room to miss without finding
                trouble. You might leave a longer putt, but you've
                reduced the chance of a penalty.
              </p>

              <a
                href="/coaching"
                className="
                  inline-flex min-h-11 items-center gap-2
                  text-sm font-bold text-forest-900
                  underline decoration-sage-300
                  underline-offset-4
                  hover:decoration-current
                "
              >
                Explore coaching tiers
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Illustration */}
          <ApproachDiagram />

        </div>
      </Container>
    </section>
  )
}
