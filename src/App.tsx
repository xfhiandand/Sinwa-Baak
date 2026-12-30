import SiteHeader from './sections/SiteHeader'
import HeroSection from './sections/HeroSection'
import IntroSection from './sections/IntroSection'
import ModulesSection from './sections/ModulesSection'
import ClosingSection from './sections/ClosingSection'

export default function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <IntroSection />
        <ModulesSection />
        <ClosingSection />
      </main>
    </>
  )
}
