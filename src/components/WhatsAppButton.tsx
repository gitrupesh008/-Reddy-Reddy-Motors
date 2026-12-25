import { MessageCircle } from 'lucide-react';
import { DealershipSettings } from '../types';
import { buildWhatsappUrl } from '../utils/links';

interface WhatsAppButtonProps {
  settings: DealershipSettings;
  customMessage?: string;
}

export function WhatsAppButton({ settings, customMessage }: WhatsAppButtonProps) {
  const href = buildWhatsappUrl(
    settings.whatsappNumber,
    customMessage || settings.defaultWhatsappMessage
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Reddy & Reddy Motors on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-[14px] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#15803D]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp Us</span>
    </a>
  );
}
