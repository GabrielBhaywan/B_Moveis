import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { COMPANY } from '../../data/company';
import './AboutSection.css';

export function AboutSection() {
  return (
    <section className="section-padding about-section">
      <div className="container about-grid">
        <motion.div
          className="about-visual"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="about-visual__main">
            <img
              src="/images/products/sofa-linho.jpg"
              alt="Ambiente acolhedor com móveis B Móveis"
              loading="lazy"
              className="product-img-clean"
            />
          </div>
          <div className="about-visual__inset">
            <img
              src="/images/products/mesa-lateral.jpg"
              alt="Detalhes de decoração e móveis"
              loading="lazy"
              className="product-img-clean"
            />
          </div>
        </motion.div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow">Sobre a {COMPANY.name}</span>
          <h2 className="section-title about-content__title">
            Especialista em móveis e eletrodomésticos para a sua casa.
          </h2>
          <p className="about-content__text">{COMPANY.description}</p>
          <p className="about-content__text">
            Com unidades presentes em Sergipe e na Bahia, reunimos opções para sala, quarto, cozinha e eletrodomésticos, sempre com foco em praticidade, beleza e atendimento próximo.
          </p>

          <ul className="about-highlights">
            <li>
              <CheckCircle2 size={18} />
              <span>Variedade em móveis e eletrodomésticos</span>
            </li>
            <li>
              <CheckCircle2 size={18} />
              <span>Entrega, montagem e assistência técnica</span>
            </li>
            <li>
              <CheckCircle2 size={18} />
              <span>Atendimento direto com consultores pelo WhatsApp</span>
            </li>
          </ul>

          <div className="about-content__actions">
            <Link to="/sobre" className="btn btn-dark">
              <span>Conheça nossa história</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
