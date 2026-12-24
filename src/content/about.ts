/**
 * ABOUT JACKIE
 * ------------------------------------------------------------------
 * Jackie's biography, values and photos are edited in
 * src/config/business.ts. Each About page section stays hidden while its
 * list is empty. See CONTENT_HANDOVER.md.
 */
import { business } from '@/config/business'

export type { Photo as AboutPhoto, Value as AboutValue } from '@/config/business'

export const about = {
  whyStarted: business.biography.whyStarted,
  background: business.biography.background,
  values: business.values,
  photos: business.photos,
}
