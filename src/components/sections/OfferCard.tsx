import { Tag } from 'lucide-react'
import { offerCopy, offerDaysLeft } from '../../content/offer'

/** Recuadro de la oferta junto al formulario. */
export function OfferCard() {
  return (
    <div className="border-kraft/40 bg-kraft/10 mt-8 rounded-2xl border p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-display text-kraft flex items-center gap-2 text-lg font-bold">
          <Tag aria-hidden className="size-5" />
          {offerCopy.cardTitle}
        </p>
        <span className="bg-kraft text-navy rounded-full px-3 py-1 text-xs font-semibold">
          {offerCopy.daysLeft(offerDaysLeft())}
        </span>
      </div>
      <p className="text-cream/80 mt-2 text-sm leading-relaxed">{offerCopy.cardText}</p>
    </div>
  )
}
