import type { AnchorHTMLAttributes, ReactNode } from "react";
import { trackWhatsAppClick } from "@/lib/analytics";

interface WhatsAppLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  source: string;
  children: ReactNode;
}

/**
 * Link padronizado para WhatsApp com disparo automático de evento de conversão.
 */
export function WhatsAppLink({
  source,
  href,
  onClick,
  children,
  ...props
}: WhatsAppLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        trackWhatsAppClick(source, { href });
        onClick?.(e);
      }}
      {...props}
    >
      {children}
    </a>
  );
}
