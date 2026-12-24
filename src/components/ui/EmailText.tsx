import { Fragment } from 'react'

/**
 * Renders an email address so it wraps cleanly in narrow spaces and at large text sizes:
 * - it breaks at the @ first ("nicholsonbookkeepingsolutions / @gmail.com");
 * - only when the name before the @ is itself too wide does that name break between its words,
 *   and the domain then always starts its own line, so no line ever reads as a different address
 *   (never "solutions@gmail.com").
 * The name is an inline-block (styled by .email-local), which keeps it whole on its line when it
 * fits. <wbr> adds no hyphen and does not change what is copied or read aloud.
 */
const WORD_BREAKS = /(?<=nicholson|bookkeeping)(?=[a-z])/g

export function EmailText({ email }: { email: string }) {
  const at = email.indexOf('@')
  if (at < 0) return <>{email}</>
  const words = email.slice(0, at).split(WORD_BREAKS)
  return (
    <>
      <span className="email-local">
        {words.map((w, i) => (
          <Fragment key={i}>
            {i > 0 ? <wbr /> : null}
            {w}
          </Fragment>
        ))}
      </span>
      <wbr />
      {email.slice(at)}
    </>
  )
}
