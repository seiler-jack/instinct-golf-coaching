
import { ArrowUpRight, Mail } from 'lucide-react'
import { Container } from '../components/ui/Container'
import { ContactForm } from '../components/forms/ContactForm'

function Contact() {
  return (
    <>
      <section className="border-b border-cream-300 bg-cream-100">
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

      <section
        id="contact"
        aria-labelledby="contact-form-title"
        className="py-16 lg:py-24"
      >
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            {/* Introduction */}
            <div className="max-w-lg">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-forest-600">
                Start a conversation
              </p>

              <h2
                id="contact-form-title"
                className="mt-4 font-serif text-4xl leading-tight text-forest-900 sm:text-5xl"
              >
                Tell me a little about your golf.
              </h2>

              <div className="mt-7 space-y-5 text-sm leading-7 text-forest-600 sm:text-base">
                <p>
                  Maybe you're looking to lower your handicap, make
                  better decisions on the course, or simply understand
                  why certain parts of your game aren't coming together.
                </p>

                <p>
                  Whatever brings you here, there's no need to have
                  everything figured out. Give me a little context and
                  we can work out whether Instinct is a good fit.
                </p>
              </div>

              <div className="mt-10 border-t border-cream-300 pt-7">
                <div className="flex items-start gap-4">
                  <div className="grid size-11 shrink-0 place-items-center rounded-full bg-sage-200 text-forest-900">
                    <Mail size={19} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-forest-900">
                      A personal response
                    </h3>

                    <p className="mt-1 text-sm leading-relaxed text-forest-600">
                      Your message comes directly to me. I'll review
                      it personally and follow up to continue the
                      conversation.
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-10 font-serif text-xl italic text-forest-700">
                Better golf starts with understanding where you are.
              </p>
            </div>

            {/* Contact form */}
            <div className="rounded-2xl border border-cream-300 bg-cream-50 p-6 shadow-sm sm:p-9 lg:p-10">
              <div className="mb-8">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-forest-600">
                    Your inquiry
                  </p>

                  <ArrowUpRight
                    size={18}
                    className="text-forest-600"
                    aria-hidden="true"
                  />
                </div>

                <h2 className="mt-3 font-serif text-3xl text-forest-900">
                  Let's get started.
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-forest-600">
                  A few details will help me understand your game
                  before we connect.
                </p>
              </div>

              <ContactForm source="Contact page" />
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}

export default Contact
