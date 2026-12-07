import React from 'react';
import { motion } from 'framer-motion';
import {
  Headphones,
  CreditCard,
  Truck,
  Wrench,
  ShieldCheck,
  LifeBuoy,
} from 'lucide-react';
import { COMPANY } from '../../data/company';
import './BenefitsSection.css';

const ICON_MAP = {
  Headphones,
  CreditCard,
  Truck,
  Wrench,
  ShieldCheck,
  LifeBuoy,
};

export function BenefitsSection() {
  return (
    <section className="section-padding benefits-section">
      <div className="container">
        <div className="benefits-header">
          <span className="eyebrow">Compromisso B Móveis</span>
          <h2 className="section-title benefits-section__title">
            Diferenciais que acompanham cada escolha.
          </h2>
        </div>

        <div className="benefits-grid">
          {COMPANY.differentials.map((item, idx) => {
            const IconComponent = ICON_MAP[item.icon] || ShieldCheck;
            return (
              <motion.article
                key={item.id}
                className="benefit-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="benefit-card__icon">
                  <IconComponent size={22} />
                </div>
                <h3 className="benefit-card__title">{item.title}</h3>
                <p className="benefit-card__desc">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
