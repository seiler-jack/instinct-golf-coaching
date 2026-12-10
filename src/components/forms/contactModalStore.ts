import { createContext } from 'react'

export interface ContactModalContextValue {
  openContactModal: (source?: string) => void
  closeContactModal: () => void
}

export const ContactModalContext =
  createContext<ContactModalContextValue | null>(null)