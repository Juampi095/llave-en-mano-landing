import { Check, X } from 'lucide-react'
import { comparison } from '../../content/landing'
import { SECTION_IDS } from '../../content/sections'
import { cn } from '../../lib/cn'
import { CtaLink } from '../ui/Cta'
import { Reveal } from '../ui/Reveal'
import { Container, Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

const { columns } = comparison
const lastRow = comparison.rows.length - 1

/** Etiqueta de columna visible solo en mobile, donde la tabla se apila en tarjetas. */
function MobileLabel({ children }: { children: string }) {
  return (
    <span
      aria-hidden
      className="mb-1 block text-xs font-semibold tracking-wide uppercase sm:hidden"
    >
      {children}
    </span>
  )
}

export function Comparison() {
  const id = SECTION_IDS.comparison
  return (
    <Section id={id} tone="white">
      <Container size="medium">
        <SectionHeading
          sectionId={id}
          eyebrow={comparison.eyebrow}
          title={comparison.title}
          lead={comparison.lead}
        />
        <Reveal className="mt-12">
          <table className="w-full border-separate border-spacing-0 text-left max-sm:block">
            <caption className="sr-only">{comparison.caption}</caption>
            <thead className="max-sm:sr-only">
              <tr>
                <th scope="col" className="text-ink/60 w-[28%] pb-4 text-sm font-medium">
                  {comparison.aspectHeader}
                </th>
                <th scope="col" className="text-ink/60 w-[36%] px-5 pb-4 text-sm font-semibold">
                  {columns.traditional}
                </th>
                <th
                  scope="col"
                  className="bg-navy font-display text-cream rounded-t-3xl px-5 pt-5 pb-4 text-base font-bold"
                >
                  <span className="flex items-center justify-between gap-2">
                    {columns.turnkey}
                    <span className="bg-kraft text-navy rounded-full px-2.5 py-0.5 text-xs">
                      {comparison.recommended}
                    </span>
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="max-sm:block max-sm:space-y-4">
              {comparison.rows.map((row, i) => (
                <tr
                  key={row.aspect}
                  className="max-sm:bg-cream max-sm:block max-sm:overflow-hidden max-sm:rounded-2xl"
                >
                  <th
                    scope="row"
                    className="font-display text-navy border-navy/10 border-b py-4 pr-4 align-top font-semibold max-sm:block max-sm:border-0 max-sm:px-4 max-sm:pt-4 max-sm:pb-2"
                  >
                    {row.aspect}
                  </th>
                  <td className="text-ink/70 border-navy/10 border-b px-5 py-4 align-top max-sm:block max-sm:border-0 max-sm:px-4 max-sm:pt-0">
                    <MobileLabel>{columns.traditional}</MobileLabel>
                    <span className="flex gap-2.5">
                      <X aria-hidden className="text-ink/40 mt-0.5 size-5 shrink-0" />
                      {row.traditional}
                    </span>
                  </td>
                  <td
                    className={cn(
                      'bg-navy text-cream px-5 py-4 align-top max-sm:block',
                      i === lastRow && 'sm:rounded-b-3xl sm:pb-6',
                    )}
                  >
                    <MobileLabel>{columns.turnkey}</MobileLabel>
                    <span className="flex gap-2.5">
                      <Check
                        aria-hidden
                        className="text-kraft mt-0.5 size-5 shrink-0"
                        strokeWidth={3}
                      />
                      {row.turnkey}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <Reveal className="mt-12 text-center">
          <CtaLink>{comparison.cta}</CtaLink>
        </Reveal>
      </Container>
    </Section>
  )
}
