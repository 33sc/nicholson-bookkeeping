import { HomeHero } from '@/components/sections/HomeHero'
import { CredibilityStrip } from '@/components/sections/CredibilityStrip'
import { Empathy } from '@/components/sections/Empathy'
import { FeaturedServices } from '@/components/sections/FeaturedServices'
import { MeetJackie } from '@/components/sections/MeetJackie'
import { Testimonials } from '@/components/sections/Testimonials'
import { WhoIHelpTabs } from '@/components/sections/WhoIHelpTabs'
import { FinderIntro } from '@/components/sections/FinderIntro'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { FaqSection } from '@/components/sections/FaqSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { homepageFaqIds } from '@/content/faqs'

export default function Home() {
  return (
    <>
      <HomeHero />
      <CredibilityStrip />
      <Empathy />
      <FeaturedServices />
      <MeetJackie />
      <Testimonials />
      <WhoIHelpTabs />
      <FinderIntro />
      <HowItWorks />
      <FaqSection ids={homepageFaqIds} />
      <ContactSection />
    </>
  )
}
