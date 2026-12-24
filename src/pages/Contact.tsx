import { ContactSection } from '@/components/sections/ContactSection'
import { FaqSection } from '@/components/sections/FaqSection'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'

export default function Contact() {
  return (
    <>
      <div className="border-b border-line bg-ivory">
        <div className="wrap py-4">
          <Breadcrumbs />
        </div>
      </div>
      <ContactSection headingLevel="h1" id="contact" showNextSteps />
      <FaqSection
        id="contact-faqs"
        ids={['getting-started', 'organised', 'behind']}
        title={
          <>
            Before you <span className="accent">get in touch</span>
          </>
        }
        className="border-t border-line"
        showContact={false}
      />
    </>
  )
}
