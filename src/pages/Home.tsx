
import { Hero } from '../components/sections/Hero/Hero'

function Home() {
  return (
    <Hero
      eyebrow="Instinct Golf Coaching"
      title="Play better golf by making"
      accent="better decisions."
      description="A more intentional approach to golf. Understand your tendencies, improve your decisions, and develop a game you can trust."

      primaryButton={{
        label: 'Explore Coaching',
        href: '/coaching',
      }}

      secondaryButton={{
        label: 'Our Philosophy',
        href: '/philosophy',
      }}

      supportingLabel="THOUGHTFUL COACHING • INTENTIONAL PRACTICE"
    />
  )
}

export default Home
