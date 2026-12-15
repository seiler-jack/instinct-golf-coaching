
import { MessageCircle, Sparkles } from 'lucide-react'
import { Container } from '../../ui/Container'
import { useContactModal } from '../../forms/useContactModal'

export function CoachingConversation() {
  const { openContactModal } = useContactModal()

  return (
    <section className="border-t border-cream-300 bg-cream-100">
      <Container className="py-14 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-forest-700">
              <MessageCircle size={20} aria-hidden="true" />

              <span className="font-mono text-xs tracking-widest uppercase">
                Not sure where to start?
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-extrabold text-forest-900 sm:text-4xl">
              Start with a golf conversation.
            </h2>

            <p className="mt-3 leading-relaxed text-forest-600">
              Tell me what you’re working through. We can talk about your game first
              and decide whether deeper analysis would genuinely help.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openContactModal('Coaching page — Golf Companion')}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-forest-700 px-6 text-sm font-bold text-forest-900 transition-colors hover:bg-cream-200"
          >
            Start for free
            <Sparkles size={16} aria-hidden="true" />
          </button>
        </div>
      </Container>
    </section>
  )
}
