
import { Container } from '../../ui/Container'

export function ContactHero() {
  return (
    <section className="border-b border-cream-300 bg-cream-100">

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

      <Container className="py-16 lg:py-24">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-forest-600">
            Get in touch
          </p>

          <h1 className="mt-5 text-5xl font-extrabold leading-[1.05] tracking-tight text-forest-900 sm:text-6xl lg:text-7xl">
            Let's talk about your game.
          </h1>

          <p className="mt-7 max-w-2xl font-serif text-2xl leading-relaxed text-forest-700 sm:text-3xl">
            Every golfer has a different story. I'd like to hear yours
            and learn a little about where you want to go.
          </p>
        </div>
      </Container>
    </section>
  )
}
