
import type { ReactNode } from 'react'
import { AnnouncementBar } from './AnnouncementBar'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

interface MainLayoutProps {
  children: ReactNode
  showAnnouncement?: boolean
  showFooter?: boolean
}

export function MainLayout({
  children,
  showAnnouncement = true,
  showFooter = true,
}: MainLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      {showAnnouncement && <AnnouncementBar />}

      <Navbar />

      <main className="flex-1">
        {children}
      </main>

      {showFooter && <Footer />}
    </div>
  )
}
