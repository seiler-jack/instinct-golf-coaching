
import { ArrowUpRight } from 'lucide-react'
import { Container } from '../ui/Container'

interface FooterLink {
  label: string
  href: string
}

interface FooterProps {
  brandName?: string
  description?: string
  navigationLinks?: FooterLink[]
  socialLinks?: FooterLink[]
  copyrightName?: string
}

const defaultNavigation: FooterLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Philosophy', href: '/philosophy' },
  { label: 'Coaching', href: '/coaching' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

const currentYear = new Date().getFullYear()

export function Footer({
  brandName = 'INSTINCT',
  description = 'A thoughtful, performance-driven approach to golf coaching. Understand your game, make better decisions, and play with confidence.',
  navigationLinks = defaultNavigation,
  socialLinks = [],
  copyrightName = 'Instinct Golf Coaching',
}: FooterProps) {

  return (
    <footer className="bg-forest-900 text-cream-50">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand information */}
          <div className="lg:col-span-2">
            <a href="/" className="inline-flex items-baseline gap-2">
              <span className="font-sans text-2xl font-extrabold tracking-tight">
                {brandName}
              </span>

              <span className="font-serif text-xl italic text-sage-200">
                Golf Coaching
              </span>
            </a>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-sage-200">
              {description}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-sage-200">
              Explore
            </h3>

            <ul className="mt-5 space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cream-50 transition hover:text-sage-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social links */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-sage-200">
              Connect
            </h3>

            {socialLinks.length > 0 ? (
              <ul className="mt-5 space-y-3">
                {socialLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-cream-50 transition hover:text-sage-200"
                    >
                      {link.label}
                      <ArrowUpRight size={14} />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-sage-200">
                Follow along for coaching insights, golf tips, and updates.
              </p>
            )}
          </div>
        </div>

        {/* Bottom footer */}
        <div className="flex flex-col gap-3 border-t border-forest-600 py-6 text-xs text-sage-200 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {copyrightName}. All rights reserved.
          </p>

          <p className="font-mono uppercase tracking-widest">
            Play Better. Think Differently.
          </p>
        </div>
      </Container>
    </footer>
  )
}
