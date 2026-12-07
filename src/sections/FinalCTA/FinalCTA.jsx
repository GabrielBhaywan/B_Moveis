import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY } from '../../data/company';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import './FinalCTA.css';

export function FinalCTA() {
  return (
    <section className="section-padding final-cta-section">
      <div className="container">
        <div className="final-cta-box">
          <div className="final-cta-box__glow" aria-hidden="true" />
          <span className="eyebrow" style={{ color: '#E12534' }}>
            Atendimento Personalizado
          </span>
          <h2 className="display-title final-cta-box__title">
            Seu próximo ambiente começa aqui.
          </h2>
          <p className="final-cta-box__desc">
            Explore nosso catálogo demonstrativo ou converse diretamente com a equipe da B Móveis para tirar dúvidas sobre produtos, medidas e condições.
          </p>
          <div className="final-cta-box__actions">
            <a
              href={buildWhatsAppUrl(COMPANY.defaultMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <MessageCircle size={18} />
              <span>Fale com a B Móveis</span>
            </a>
            <Link to="/produtos" className="btn btn-outline-light">
              <span>Explorar catálogo</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
