
import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { Container } from '../ui/Container'
import { useContactModal } from '../forms/useContactModal'

export interface NavLink {
  label: string
  href: string
}

interface NavbarProps {
  links?: NavLink[]
  ctaLabel?: string
  brandName?: string
  brandDescriptor?: string
}

const defaultLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Philosophy', href: '/philosophy' },
  { label: 'Coaching', href: '/coaching' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export function Navbar({
  links = defaultLinks,
  ctaLabel = 'Book a Strategy Session',
  brandName = 'INSTINCT',
  brandDescriptor = 'Golf Coaching',
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { openContactModal } = useContactModal()

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-cream-300 bg-cream-50/95 backdrop-blur-md">
      <Container>
        <div className="flex min-h-20 items-center justify-between gap-6">

          {/* Brand */}
          <a
            href="/"
            className="flex shrink-0 items-center gap-2"
            aria-label="Instinct Golf Coaching home"
          >
            <span className="font-sans text-xl font-extrabold tracking-tight text-forest-900">
              {brandName}
            </span>

            <span className="font-serif text-xl italic text-forest-600">
              {brandDescriptor}
            </span>
          </a>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-forest-800 transition hover:text-forest-500"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <button
            type="button"
            onClick={() => openContactModal('Navbar — Book a Strategy Session')}
            className="hidden shrink-0 items-center gap-2 rounded-full bg-forest-900 px-5 py-3 text-sm font-semibold text-cream-50 transition-colors hover:bg-forest-600 hover:text-cream-50 lg:inline-flex"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight size={15} />
          </button>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="rounded-full p-2 text-forest-900 transition hover:bg-cream-100 lg:hidden"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile navigation */}
        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-cream-300 py-5 lg:hidden"
          >
            <div className="flex flex-col gap-5">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="text-base font-medium text-forest-900 transition hover:text-forest-600"
                >
                  {link.label}
                </a>
              ))}

              <button
                type="button"
                onClick={() => {
                  closeMenu()
                  openContactModal('Mobile Navbar — Book a Strategy Session')
                }}
                className="inline-flex w-fit items-center gap-2 rounded-full bg-forest-900 px-5 py-3 text-sm font-semibold text-cream-50 transition-colors hover:bg-forest-600 hover:text-cream-50"
              >
                <span>{ctaLabel}</span>
                <ArrowUpRight size={15} />
              </button>
            </div>
          </nav>
        )}
      </Container>
    </header>
  )
}
