
import { ArrowUpRight } from 'lucide-react'
import { ContactForm } from '../../forms/ContactForm'

export function ContactFormSection() {
  return (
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
  )
}
