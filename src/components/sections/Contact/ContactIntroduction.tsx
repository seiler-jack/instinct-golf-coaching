
import { Mail } from 'lucide-react'

export function ContactIntroduction() {
  return (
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

        <p>
          I am based out of Kansas City and love to work with 
          golfers in person, but for those outside the area, 
          I am happy to work with you remotely or via whatever 
          medium works best for you. I look forward to hearing 
          from you!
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
  )
}
