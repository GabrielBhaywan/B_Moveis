import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Tag, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { COMPANY } from '../../data/company';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import './OffersSection.css';

export function OffersSection() {
  const offers = PRODUCTS.filter((p) => p.isOffer).slice(0, 3);

  return (
    <section className="section-padding offers-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">Oportunidades Demonstrativas</span>
            <h2 className="section-title offers-section__title">
              Seleção especial em destaque.
            </h2>
          </div>

          <Link to="/ofertas" className="btn btn-primary">
            <span>Ver todas as ofertas</span>
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="offers-banner-note">
          <Tag size={17} />
          <span>
            <strong>Aviso de prévia:</strong> {COMPANY.previewDisclaimer}
          </span>
        </div>

        <div className="offers-grid">
          {offers.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
