import { PageHero } from '@/components/sections/PageHero'
import { EmailText } from '@/components/ui/EmailText'
import { site } from '@/config/site'
import { business } from '@/config/business'

/**
 * Privacy policy. Describes how THIS website actually works. Jackie should
 * review it (see CLIENT_INFORMATION_NEEDED.md) and it must be updated if
 * analytics, cookies or a different form service are ever added.
 */
export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy policy" intro="How this website handles your information, in plain English." />
      <section aria-label="Policy details" className="section bg-white">
        <div className="wrap">
          <div className="prose-nbs max-w-prose">
            <p className="text-small !text-slate">Last updated: December 2026</p>

            <h2>Who I am</h2>
            <p>
              This website belongs to {site.owner}, trading as {site.name}. If you have any questions about this policy
              or your information, please email{' '}
              <a href={`mailto:${site.email}`} className="[overflow-wrap:anywhere]">
                <EmailText email={site.email} />
              </a>{' '}
              or call <a href={site.phone.href}>{site.phone.display}</a>.
            </p>

            <h2>What information is collected</h2>
            <p>
              You can browse this website without giving any personal information. If you send a message using the
              contact form, it collects:
            </p>
            <ul>
              <li>your name and email address</li>
              <li>your telephone number, if you choose to give it</li>
              <li>the service you’re interested in, and your message</li>
              <li>your support finder answers, but only if you choose to include them</li>
            </ul>
            <p>
              Please don’t send bank details, passwords or sensitive documents through the website. If I need documents
              from you, we’ll agree a suitable way to share them.
            </p>

            <h2>How it’s used</h2>
            <p>
              Your details are used to reply to your enquiry and, if we go on to work together, to provide the services
              you’ve asked for. They’re never sold or used for marketing lists.
            </p>

            <h2>How your message reaches me</h2>
            <p>
              The contact form is processed by FormSubmit (formsubmit.co), a form service that passes your message to my
              email inbox. Your message is therefore handled by FormSubmit and by my email provider in order to deliver
              it.
            </p>

            <h2>The support finder</h2>
            <p>
              The support finder runs entirely in your web browser. Your answers aren’t sent to me or anyone else. If you
              choose to bring them to the contact form, they’re held temporarily in your browser’s session storage and
              shown on the form, where you can edit or remove them. They’re only sent if you send your message with them
              attached. Starting the support finder again, removing them or sending your message clears them, and
              session storage is cleared when you close the browser tab.
            </p>

            <h2>Cookies and analytics</h2>
            <p>
              This website doesn’t use advertising or analytics cookies, and it doesn’t track you across other websites.
              Fonts are served from this website rather than a third party. Session storage is used only to keep a
              half-written enquiry while you look around the site and, if you choose, your support finder answers, as
              described above. Nothing is stored after your message is sent.
            </p>

            <h2>Hosting</h2>
            <p>
              This website is hosted by Vercel. Like most web hosts, Vercel may process technical information such as
              your IP address and browser type in server logs, to keep the website secure and working properly.
            </p>

            <h2>How long information is kept</h2>
            <p>
              Enquiry emails are kept only for as long as they’re needed to deal with your enquiry or any work that
              follows from it.
            </p>

            <h2>Your rights</h2>
            <p>
              Under UK data protection law you have the right to ask for a copy of the information held about you, and
              to ask for it to be corrected or deleted. To do so, please get in touch using the details above.
            </p>
            {business.icoRegistrationNumber ? (
              <p>
                {site.name} is registered with the Information Commissioner’s Office, registration number{' '}
                {business.icoRegistrationNumber}.
              </p>
            ) : null}
            <p>
              If you’re unhappy with how your information has been handled, you can complain to the Information
              Commissioner’s Office at <a href="https://ico.org.uk/">ico.org.uk</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
