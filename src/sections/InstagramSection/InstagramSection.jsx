import React from 'react';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { COMPANY } from '../../data/company';
import './InstagramSection.css';

const DEMO_GALLERY = [
  { id: 1, image: '/images/products/sofa-boucle.jpg', alt: 'Inspiração sala de estar demonstrativa' },
  { id: 2, image: '/images/products/poltrona-veludo.jpg', alt: 'Poltrona em destaque demonstrativo' },
  { id: 3, image: '/images/products/cama-casal.jpg', alt: 'Ambiente de quarto demonstrativo' },
  { id: 4, image: '/images/products/mesa-jantar.jpg', alt: 'Sala de jantar demonstrativa' },
];

export function InstagramSection() {
  return (
    <section className="section-padding insta-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">Redes Sociais</span>
            <h2 className="section-title insta-section__title">
              Acompanhe a B Móveis no Instagram.
            </h2>
            <p className="insta-section__note">
              Galeria ilustrativa de prévia • Acesse nosso perfil oficial{' '}
              <strong>{COMPANY.contacts.instagramHandle}</strong> para conferir as novidades reais.
            </p>
          </div>

          <a
            href={COMPANY.contacts.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-dark"
          >
            <Instagram size={18} />
            <span>Conheça nosso Instagram</span>
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="insta-grid">
          {DEMO_GALLERY.map((item) => (
            <a
              key={item.id}
              href={COMPANY.contacts.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="insta-tile"
            >
              <img src={item.image} alt={item.alt} loading="lazy" className="product-img-clean" />
              <div className="insta-tile__overlay">
                <Instagram size={24} />
                <span>{COMPANY.contacts.instagramHandle}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
