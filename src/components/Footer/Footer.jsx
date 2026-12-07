import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MessageCircle, MapPin, RotateCcw } from 'lucide-react';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import { COMPANY } from '../../data/company';
import { CATEGORIES } from '../../data/categories';
import { STORES } from '../../data/stores';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import './Footer.css';

export function Footer({ onReplayIntro }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <BrandLogo variant="light" size="md" showSubtitle />
            <p className="site-footer__desc">{COMPANY.description}</p>
            <div className="site-footer__socials">
              <a
                href={buildWhatsAppUrl(COMPANY.defaultMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__social-btn"
                aria-label="WhatsApp oficial B Móveis"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href={COMPANY.contacts.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__social-btn"
                aria-label="Instagram oficial B Móveis"
              >
                <Instagram size={18} />
              </a>
              <a
                href={`mailto:${COMPANY.contacts.email}`}
                className="site-footer__social-btn"
                aria-label="E-mail oficial B Móveis"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Navegação</h3>
            <ul className="site-footer__list">
              <li><Link to="/">Início</Link></li>
              <li><Link to="/produtos">Catálogo de Produtos</Link></li>
              <li><Link to="/ofertas">Ofertas Demonstrativas</Link></li>
              <li><Link to="/sobre">Sobre Nós</Link></li>
              <li><Link to="/contato">Contato</Link></li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Categorias</h3>
            <ul className="site-footer__list">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/produtos?categoria=${cat.id}`}>{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Unidades &amp; Contato</h3>
            <ul className="site-footer__units">
              {STORES.map((store) => (
                <li key={store.id}>
                  <MapPin size={14} className="site-footer__pin" />
                  <span>{store.fullLocation}</span>
                </li>
              ))}
            </ul>
            <div className="site-footer__contacts">
              <a href={buildWhatsAppUrl(COMPANY.defaultMessages.general)} target="_blank" rel="noopener noreferrer">
                WhatsApp: {COMPANY.contacts.whatsappDisplay}
              </a>
              <a href={`mailto:${COMPANY.contacts.email}`}>
                E-mail: {COMPANY.contacts.email}
              </a>
              <a href={COMPANY.contacts.instagramUrl} target="_blank" rel="noopener noreferrer">
                Instagram: {COMPANY.contacts.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copy">
            © B Móveis — Todos os direitos reservados.
          </p>
          <p className="site-footer__disclaimer">{COMPANY.previewDisclaimer}</p>
          {onReplayIntro && (
            <button
              type="button"
              className="site-footer__replay"
              onClick={onReplayIntro}
            >
              <RotateCcw size={13} />
              <span>Rever introdução 3D</span>
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
