
import { Container } from '../components/ui/Container'
import { ContactHero } from '../components/sections/Contact/ContactHero'
import { ContactIntroduction } from '../components/sections/Contact/ContactIntroduction'
import { ContactFormSection } from '../components/sections/Contact/ContactFormSection'

function Contact() {
  return (
    <>
      <ContactHero />

      <section
        id="contact"
        aria-labelledby="contact-form-title"
        className="py-16 lg:py-24"
      >
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <ContactIntroduction />
            <ContactFormSection />
          </div>
        </Container>
      </section>
    </>
  )
}

export default Contact
