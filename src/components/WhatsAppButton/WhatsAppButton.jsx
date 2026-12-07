import React from 'react';
import { MessageCircle } from 'lucide-react';
import { COMPANY } from '../../data/company';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import './WhatsAppButton.css';

export function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl(COMPANY.defaultMessages.general)}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      aria-label="Falar com a B Móveis pelo WhatsApp"
      title="Atendimento pelo WhatsApp"
    >
      <span className="floating-whatsapp__pulse" aria-hidden="true" />
      <MessageCircle size={24} />
      <span className="floating-whatsapp__label">Fale conosco</span>
    </a>
  );
}
