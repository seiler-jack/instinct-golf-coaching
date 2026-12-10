import { useState, type ReactNode } from 'react'
import { ContactModal } from './ContactModal'
import { ContactModalContext } from './contactModalStore'

export function ContactModalProvider({
  children,
}: {
  children: ReactNode
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [source, setSource] = useState('Website inquiry')

  function openContactModal(source = 'Website inquiry') {
    setSource(source)
    setIsOpen(true)
  }

  function closeContactModal() {
    setIsOpen(false)
  }

  return (
    <ContactModalContext.Provider
      value={{ openContactModal, closeContactModal }}
    >
      {children}

      <ContactModal
        isOpen={isOpen}
        source={source}
        onClose={closeContactModal}
      />
    </ContactModalContext.Provider>
  )
}