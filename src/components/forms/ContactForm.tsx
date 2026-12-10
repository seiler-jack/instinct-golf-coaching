
import { useState, type FormEvent } from 'react'
import { ArrowRight, Check, LoaderCircle } from 'lucide-react'

interface ContactFormProps {
  source?: string
}

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error'

const inputClasses = `
  w-full rounded-xl border border-cream-300
  bg-cream-100 px-4 py-3.5 text-sm text-forest-900
  placeholder:text-forest-600/50
  transition
  focus:border-forest-600 focus:outline-none
  focus:ring-2 focus:ring-sage-200
`

const labelClasses = `
  mb-2 block text-xs font-semibold text-forest-900
`

export function ContactForm({
  source = 'Contact page',
}: ContactFormProps) {
  const [status, setStatus] = useState<SubmissionStatus>('idle')

  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT
  const isConfigured = Boolean(endpoint)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!endpoint) return

    setStatus('submitting')

    const form = event.currentTarget
    const formData = new FormData(form)

    formData.set('source', source)

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error('Unable to submit your message.')
      }

      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        className="rounded-2xl border border-sage-200 bg-cream-100 px-6 py-12 text-center"
      >
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-sage-200 text-forest-900">
          <Check size={26} />
        </div>

        <h3 className="mt-5 font-serif text-3xl text-forest-900">
          Thanks for reaching out.
        </h3>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-forest-600">
          Your message has been sent. I'll be in touch as soon as I can.
        </p>

        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-7 text-xs font-semibold text-forest-800 underline underline-offset-4 hover:text-forest-600"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input
        type="hidden"
        name="source"
        value={source}
      />

      <input
        type="hidden"
        name="_subject"
        value={`New inquiry — Instinct Golf Coaching (${source})`}
      />

      {/* Spam protection honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label htmlFor="contact-name" className={labelClasses}>
          Full Name <span className="text-forest-600">*</span>
        </label>

        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          required
          className={inputClasses}
        />
      </div>

      <div>
        <label htmlFor="contact-email" className={labelClasses}>
          Email Address <span className="text-forest-600">*</span>
        </label>

        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          className={inputClasses}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-handicap" className={labelClasses}>
            Current Handicap Index
          </label>

          <input
            id="contact-handicap"
            name="handicap"
            type="text"
            placeholder="e.g. 12.4"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="contact-format" className={labelClasses}>
            Preferred Format
          </label>

          <select
            id="contact-format"
            name="preferred_format"
            defaultValue=""
            className={inputClasses}
          >
            <option value="" disabled>
              Select a format
            </option>
            <option value="Remote (Zoom)">Remote (Zoom)</option>
            <option value="Chat (WhatsApp)">Chat (WhatsApp)</option>
            <option value="In-Person On-Course">
              In-Person On-Course
            </option>
            <option value="Not Sure Yet">Not Sure Yet</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClasses}>
          What's the biggest frustration in your golf game?
        </label>

        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="Tell me a little about your game and what you'd like to improve..."
          className={`${inputClasses} resize-y`}
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="text-sm text-red-700">
          Something went wrong while sending your message. Please try again.
        </p>
      )}

      {!isConfigured && (
        <p className="text-xs leading-relaxed text-forest-600">
          Email delivery is being configured. This form will be available
          once setup is complete.
        </p>
      )}

      <button
        type="submit"
        disabled={!isConfigured || status === 'submitting'}
        className="
          inline-flex w-full items-center justify-center gap-3
          rounded-full bg-forest-900 px-6 py-4
          text-sm font-semibold text-cream-50
          transition hover:bg-forest-600
          focus-visible:outline-2 focus-visible:outline-offset-2
          focus-visible:outline-forest-600
          disabled:cursor-not-allowed disabled:opacity-50
        "
      >
        {status === 'submitting' ? (
          <>
            Sending message
            <LoaderCircle size={17} className="animate-spin" />
          </>
        ) : (
          <>
            Send Message
            <ArrowRight size={17} />
          </>
        )}
      </button>

      <p className="text-center text-xs text-forest-600">
        Sending an inquiry is simply a way to start a conversation. This is not a commitment.
      </p>
    </form>
  )
}
