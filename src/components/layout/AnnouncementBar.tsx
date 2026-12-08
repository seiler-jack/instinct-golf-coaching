
import { useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'

interface AnnouncementBarProps {
  message?: string
  linkLabel?: string
  linkHref?: string
  dismissible?: boolean
}

export function AnnouncementBar({
  message = 'Thoughtful coaching. Better decisions. Lower scores.',
  linkLabel = 'Explore coaching',
  linkHref = '#coaching',
  dismissible = true,
}: AnnouncementBarProps) {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  return (
    <div className="relative bg-forest-900 px-10 py-3 text-cream-50">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 text-center">
        <p className="text-xs font-medium tracking-wide sm:text-sm">
          {message}
        </p>

        {linkLabel && (
          <a
            href={linkHref}
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold underline underline-offset-4 transition hover:text-sage-200 sm:text-sm"
          >
            {linkLabel}
            <ArrowUpRight size={13} />
          </a>
        )}
      </div>

      {dismissible && (
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss announcement"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 transition hover:bg-white/10"
        >
          <X size={15} />
        </button>
      )}
    </div>
  )
}
