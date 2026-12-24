import { HomeHero } from '@/components/sections/HomeHero'
import { Empathy } from '@/components/sections/Empathy'
import { FeaturedServices } from '@/components/sections/FeaturedServices'
import { MeetJackie } from '@/components/sections/MeetJackie'
import { Testimonials } from '@/components/sections/Testimonials'
import { WhoIHelpTabs } from '@/components/sections/WhoIHelpTabs'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { FaqSection } from '@/components/sections/FaqSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { homepageFaqIds } from '@/content/faqs'

export default function Home() {
  return (
    <>
      <HomeHero />
      <Empathy />
      <FeaturedServices />
      <MeetJackie />
      <Testimonials />
      <WhoIHelpTabs />
      <HowItWorks />
      <FaqSection ids={homepageFaqIds} showContact={false} />
      <ContactSection />
    </>
  )
}
