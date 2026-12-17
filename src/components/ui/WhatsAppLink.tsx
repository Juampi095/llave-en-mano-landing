import type { ComponentProps, MouseEvent } from 'react'
import { isWhatsappDemo, site } from '../../content/site'
import { showDemoNotice } from '../../lib/demoNotice'
import { externalLinkProps, whatsappLink } from '../../lib/links'

type WhatsAppLinkProps = Omit<ComponentProps<'a'>, 'href' | 'target' | 'rel'> & {
  message?: string
}

/**
 * Link a WhatsApp con el mensaje armado. Sin número configurado (demo de
 * portfolio) no sale de la página: muestra un aviso explicando qué haría.
 */
export function WhatsAppLink({ message, onClick, ...props }: WhatsAppLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event)
    if (!isWhatsappDemo) return
    event.preventDefault()
    showDemoNotice(site.whatsapp.demoNotice)
  }
  return (
    <a
      href={whatsappLink(message)}
      {...(isWhatsappDemo ? {} : externalLinkProps)}
      onClick={handleClick}
      {...props}
    />
  )
}
