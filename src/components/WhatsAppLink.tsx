const number = '+598 92371949';
const chat = 'https://wa.me/' + number.replace(/\D/g, '');

export default function WhatsAppLink({ floating = false, code }: { floating?: boolean; code?: string }) {
  return (
    <a
      className={floating ? 'camp-whatsapp-float' : 'camp-whatsapp-link'}
      href={code ? `${chat}?text=${encodeURIComponent(code)}` : chat}
      target="_blank"
      rel="noopener noreferrer"
      title={floating ? 'WhatsApp · Camping Arequita' : undefined}
    >
      <svg viewBox="0 0 24 24" width={floating ? 30 : 18} height={floating ? 30 : 18} fill="currentColor" aria-hidden="true">
        <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"
          d="M3.5 17.2a10 10 0 1 1 3.6 3.5L2 22l1.5-4.8Z" />
        <path d="M8.1 6.6c.2-.2.5-.3.8-.3h.6c.3 0 .5.1.7.5l1 2.4c.1.3.1.5-.1.8l-.8 1c-.2.2-.2.4 0 .6.8 1.4 1.9 2.4 3.4 3 .3.1.5.1.7-.2l1-1.2c.2-.2.4-.3.7-.2l2.2 1.1c.3.2.5.3.5.6 0 .8-.3 1.7-.9 2.2-.8.7-2 1-3.2.6-3.3-.9-6-3.2-7.5-6.2-1-1.8-.6-3.6.9-4.7Z" />
      </svg>
      <span className={floating ? 'sr-only' : undefined}>WhatsApp {number}</span>
    </a>
  );
}
