import { PageHero } from '@/components/sections/PageHero'
import { FeaturedServices } from '@/components/sections/FeaturedServices'
import { FinderIntro } from '@/components/sections/FinderIntro'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { CtaBand } from '@/components/sections/CtaBand'
import { EnquiryLink } from '@/components/ui/EnquiryLink'
import { Icon } from '@/components/ui/Icon'
import { Illustration } from '@/components/illustrations'

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Bookkeeping and tax support, <span className="accent">explained clearly.</span>
          </>
        }
        intro="From everyday bookkeeping to Self Assessment, VAT, payroll and CIS, I’ll look after the parts of your finances that take up your time, and explain everything in plain English."
        actions={
          <>
            <EnquiryLink location="services-hero" className="btn btn-primary">
              Speak to Jackie <Icon name="arrow" size={18} />
            </EnquiryLink>
            <a href="/support-finder/" className="btn btn-ghost">
              Help me choose
            </a>
          </>
        }
        aside={<Illustration name="ledger" draw className="mx-auto max-w-[24rem]" />}
      />
      <FeaturedServices eyebrow="Where I can help" />
      <FinderIntro />
      <HowItWorks />
      <CtaBand
        location="services-cta"
        title={
          <>
            Not sure which service you need? <span className="accent">Just ask.</span>
          </>
        }
      />
    </>
  )
}
