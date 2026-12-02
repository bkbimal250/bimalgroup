import { MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { siteConfig } from '@/src/data/site';

export function FloatingWhatsAppButton() {
  const { pathname } = useLocation();

  if (pathname === '/enquiries') {
    return null;
  }

  const phoneNumber = siteConfig.primaryPhone?.replace(/\D/g, '');
  if (!phoneNumber) {
    throw new Error(
      'Configure siteConfig.primaryPhone before rendering the WhatsApp button.',
    );
  }
  const message = encodeURIComponent(
    `Hi ${siteConfig.brandName}, I'd like to discuss a project.`,
  );
  const href = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${siteConfig.brandName} on WhatsApp`}
      title="Chat with us on WhatsApp"
      className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))] right-4 z-[44] inline-flex min-h-12 items-center gap-2.5 rounded-full border border-[var(--accent)] bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-foreground)] shadow-lg transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span>Chat with us</span>
    </a>
  );
}
