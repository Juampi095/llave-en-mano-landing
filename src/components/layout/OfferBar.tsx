import { Tag } from 'lucide-react'
import { offerCopy, offerDaysLeft } from '../../content/offer'
import { anchor, SECTION_IDS } from '../../content/sections'
import { cn } from '../../lib/cn'

/** Franja superior de la oferta. Se pliega al hacer scroll para no tapar contenido. */
export function OfferBar({ hidden }: { hidden: boolean }) {
  return (
    <div
      className={cn(
        'bg-kraft text-navy grid transition-[grid-template-rows] duration-300',
        hidden ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]',
      )}
      aria-hidden={hidden}
    >
      <div className="overflow-hidden">
        <p className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-5 py-2 text-center text-sm">
          <Tag aria-hidden className="size-4 shrink-0" />
          <strong className="font-semibold sm:hidden">{offerCopy.barShort}</strong>
          <strong className="hidden font-semibold sm:inline">{offerCopy.badge}:</strong>
          <span className="hidden sm:inline">{offerCopy.bar}</span>
          <span className="bg-navy text-cream rounded-full px-2.5 py-0.5 text-xs font-semibold">
            {offerCopy.daysLeft(offerDaysLeft())}
          </span>
          <a
            href={anchor(SECTION_IDS.contact)}
            tabIndex={hidden ? -1 : undefined}
            className="hidden font-semibold underline underline-offset-4 sm:inline"
          >
            {offerCopy.barLink}
          </a>
        </p>
      </div>
    </div>
  )
}
