
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { ContactForm } from './ContactForm'

interface ContactModalProps {
  isOpen: boolean
  source: string
  onClose: () => void
}

export function ContactModal({
  isOpen,
  source,
  onClose,
}: ContactModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          dialogRef.current?.close()
        }
      }}
      className="
        m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-xl
        overflow-y-auto rounded-2xl border border-cream-300
        bg-cream-50 p-0 text-forest-900 shadow-2xl
        backdrop:bg-forest-900/60
      "
    >
      <div className="relative p-6 sm:p-9">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close contact form"
          className="
            absolute right-5 top-5 grid size-9 place-items-center
            rounded-full text-forest-600 transition
            hover:bg-cream-100 hover:text-forest-900
          "
        >
          <X size={20} />
        </button>

        <div className="mb-8 pr-10">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-forest-600">
            Start a conversation
          </p>

          <h2 className="mt-3 font-serif text-3xl text-forest-900 sm:text-4xl">
            Let's talk about your game.
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-forest-600">
            Tell me a little about where you are and what you'd like
            to work on. We can take it from there.
          </p>
        </div>

        <ContactForm source={source} />
      </div>
    </dialog>
  )
}
