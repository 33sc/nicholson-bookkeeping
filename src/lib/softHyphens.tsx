import { cloneElement, isValidElement, type ReactNode } from 'react'

/**
 * Chrome does not hyphenate capitalised words, so a long word that opens a heading
 * ("Straightforward …") breaks at an arbitrary letter when the screen is very narrow for the
 * chosen text size (for example 150% or 200% text on a phone). A soft hyphen (U+00AD) gives it
 * a proper break point. It is invisible unless the word actually has to break, and screen
 * readers and in-page find ignore it. Used for page headings only, never for titles or data.
 */
const WORDS: Record<string, string> = {
  Straightforward: 'Straight\u00ADforward',
  Bookkeeping: 'Book\u00ADkeeping',
}
const RE = new RegExp(`\\b(${Object.keys(WORDS).join('|')})\\b`, 'g')

export function softHyphens(node: ReactNode): ReactNode {
  if (typeof node === 'string') return node.replace(RE, (w) => WORDS[w] ?? w)
  if (isValidElement<{ children?: ReactNode }>(node) && node.props.children !== undefined) {
    const kids = node.props.children
    return Array.isArray(kids)
      ? cloneElement(node, undefined, ...kids.map(softHyphens))
      : cloneElement(node, undefined, softHyphens(kids))
  }
  return node
}
