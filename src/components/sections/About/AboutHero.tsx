
import { ExternalLink, Flag, Image as ImageIcon } from 'lucide-react'

import { Container } from '../../ui/Container'

export function AboutHero() {
  return (
    <section className="border-b border-cream-300 bg-cream-100">
      <Container>
        <div className="grid items-center gap-10 py-14 lg:grid-cols-[1.15fr_.85fr] lg:gap-20 lg:py-24">
          <div>
            <p className="font-mono text-xs font-medium tracking-[.18em] text-forest-600 uppercase">
              Founder & Coach, Instinct Golf
            </p>

            <h1 className="mt-5 text-5xl leading-[1.05] font-extrabold tracking-tight text-forest-900 sm:text-6xl lg:text-7xl">
              Hi, I’m Jack.
            </h1>

            <p className="mt-7 max-w-2xl font-serif text-2xl leading-relaxed text-forest-700 sm:text-3xl">
              I love getting better at golf. Just as much, I love helping someone else see a clearer way forward.
            </p>
          </div>

          <div className="relative pb-16 sm:pb-14">
            <figure className="aspect-[4/5] overflow-hidden rounded-2xl border border-cream-300 bg-cream-200">
              <div className="flex h-full flex-col items-center justify-center px-6 text-center text-forest-600">
                <span className="grid size-14 place-items-center rounded-full border border-sage-200 bg-cream-100">
                  <ImageIcon size={22} aria-hidden="true" />
                </span>
                <figcaption className="mt-4 text-sm font-semibold text-forest-700">
                  Portrait or on-course image
                </figcaption>
                <p className="mt-1 text-xs">A personal photo can live here.</p>
              </div>
            </figure>

            <aside
              aria-label="Jack’s player profile"
              className="absolute -bottom-2 left-4 w-64 overflow-hidden rounded-2xl border border-forest-700 bg-forest-900 text-cream-50 shadow-xl sm:-left-6 lg:-left-10"
            >
              <div className="flex items-center justify-between border-b border-forest-700 px-4 py-3">
                <span className="flex items-center gap-2 text-[10px] font-bold tracking-[.16em] uppercase">
                  <Flag size={13} aria-hidden="true" /> Player profile
                </span>
                <span className="size-1.5 rounded-full bg-sage-300" />
              </div>

              <div className="px-4 py-4">
                <p className="font-mono text-[9px] tracking-[.16em] text-sage-300 uppercase">
                  Current index
                </p>
                <p className="mt-1 font-mono text-4xl tracking-tighter text-white">
                  +1.6
                </p>

                <div className="mt-3 flex items-center justify-between gap-3 border-t border-forest-700 pt-3">
                  <div>
                    <p className="font-mono text-[9px] tracking-[.14em] text-sage-300 uppercase">
                      GHIN number
                    </p>
                    <p className="mt-1 font-mono text-sm font-medium text-cream-50">
                      1655984
                    </p>
                  </div>
                  <a
                    href="https://www.ghin.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] font-semibold text-sage-200 underline decoration-sage-300/60 underline-offset-4 transition hover:text-white hover:decoration-white"
                    aria-label="Look up Jack’s GHIN number on GHIN.com"
                  >
                    GHIN lookup
                    <ExternalLink size={11} aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-3 flex gap-4 border-t border-forest-700 pt-3 text-[10px] text-sage-300">
                  <span><strong className="mr-1 font-mono text-cream-50">20</strong> years playing</span>
                  <span><strong className="mr-1 font-mono text-cream-50">10</strong> at scratch or better</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </Container>
    </section>
  )
}
