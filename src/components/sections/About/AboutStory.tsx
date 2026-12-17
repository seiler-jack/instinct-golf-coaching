
import { Play } from 'lucide-react'

import { Container } from '../../ui/Container'

export function AboutStory() {
  return (
    <section aria-labelledby="story-title" className="py-14 lg:py-24">
      <Container className="max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_19rem] lg:gap-20">
          <article className="max-w-2xl">
            <h2
              id="story-title"
              className="font-serif text-4xl leading-tight text-forest-900 sm:text-5xl"
            >
              A letter to golf... and you.
            </h2>

            <div className="mt-8 space-y-6 text-base leading-8 text-forest-700 sm:text-lg">
              <p>
                I've been playing golf for the last 20 years—all of my adult 
                life—and I honestly believe it's the greatest sport in the 
                world. There are so many things to love about it: the battles 
                with yourself, the challenges nature throws your way, the 
                pursuit of perfection in a game where perfection is impossible. 
                You can spend a lifetime playing and still feel like you've only
                scratched the surface.
              </p>

              <p>
                What has always held my attention is that there is no finish
                line. You can always understand your swing a little better,
                sharpen a part of your game, or learn to see the course
                differently. I love practicing, competing, and finding ways
                to squeeze every last ounce of performance out of the skills
                I have. I've played amateur tournaments regularly for most of
                my adult life and have maintained a plus-to-scratch handicap
                for the better part of the last decade.
              </p>

              <p>
                I spent years taking lessons growing up, and I can't recommend
                working with a good swing coach enough. Those experiences
                helped shape me as a golfer. But for much of my golfing life,
                I've also been my own coach. I've spent countless hours
                experimenting, learning through experience, and trying to
                understand not just what works, but why. Along the way, I've
                come to appreciate some of the game's deeper truths: how to
                think your way around a golf course, how to manage your
                expectations, how to make better decisions, and how to get the
                most out of the game you brought that day.
              </p>

              <p>
                Over time, friends began asking for help with strategy and
                swing mechanics. I found that I cared about their progress as
                much as my own. And I started noticing something: there are
                so many strokes lost that have very little to do with the golf
                swing. They're lost in poor decisions, misplaced expectations,
                misunderstood situations, and a lack of confidence in what to
                do next. These are things you won't necessarily learn from a
                swing video on YouTube. They're learned by understanding how
                to actually play the game.
              </p>

              <p>
                That's where I come in. I want to help you see the course
                differently, think more clearly, make smarter decisions, and
                play with greater intention. Often times you don't need 
                truckloads of data to get better, just like you don't always 
                need a different swing or a different outlook to enjoy golf 
                more. Sometimes you need better information, a simpler decision, 
                and the confidence to commit to it.
              </p>
            </div>

            <p className="mt-10 border-l-2 border-sage-200 pl-6 font-serif text-2xl leading-relaxed text-forest-800">
              <strong className="font-semibold">
                I want to teach you to PLAY golf, not keep letting golf play you.
              </strong>
            </p>
          </article>

          <aside className="space-y-7 lg:pt-2">
            <figure className="overflow-hidden rounded-2xl border border-cream-300 bg-forest-900 text-cream-50">
              <div className="grid aspect-[4/5] place-items-center px-5 text-center">
                <div>
                  <span className="mx-auto grid size-14 place-items-center rounded-full border border-sage-200/50 bg-white/5">
                    <Play className="ml-1" size={21} aria-hidden="true" />
                  </span>

                  <figcaption className="mt-4 text-sm font-semibold">
                    Swing video
                  </figcaption>

                  <p className="mt-2 text-xs leading-relaxed text-sage-200">
                    Down-the-line or face-on footage can live here.
                  </p>
                </div>
              </div>
            </figure>

            <dl className="space-y-5 border-t border-cream-300 pt-6 text-sm">
              <div>
                <dt className="font-mono text-xs tracking-wider text-forest-600 uppercase">
                  Playing
                </dt>
                <dd className="mt-1 text-forest-900">20 years and counting</dd>
              </div>

              <div>
                <dt className="font-mono text-xs tracking-wider text-forest-600 uppercase">
                  Competition
                </dt>
                <dd className="mt-1 text-forest-900">
                  Regular amateur tournaments
                </dd>
              </div>

              <div>
                <dt className="font-mono text-xs tracking-wider text-forest-600 uppercase">
                  Coaching
                </dt>
                <dd className="mt-1 text-forest-900">
                  Strategy and swing mechanics
                </dd>
              </div>

              <div>
                <dt className="font-mono text-xs tracking-wider text-forest-600 uppercase">
                  Location
                </dt>
                <dd className="mt-1 text-forest-900">
                  Based out of Kansas City
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </Container>
    </section>
  )
}
