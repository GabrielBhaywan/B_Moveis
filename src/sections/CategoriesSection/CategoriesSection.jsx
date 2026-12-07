import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import './CategoriesSection.css';

export function CategoriesSection() {
  return (
    <section id="categorias" className="section-padding categories-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">Ambientes &amp; Soluções</span>
            <h2 className="section-title categories-section__title">
              Categorias para toda a casa.
            </h2>
          </div>
          <p className="categories-section__lead">
            Da sala de estar aos eletrodomésticos, navegue pelos ambientes e descubra peças pensadas para o seu dia a dia.
          </p>
        </div>

        <div className="categories-grid">
          {CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              className={`category-card ${idx === 0 ? 'category-card--wide' : ''}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link to={`/produtos?categoria=${category.id}`} className="category-card__link">
                <div className="category-card__media">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="product-img-clean"
                  />
                  <div className="category-card__overlay" />
                </div>

                <div className="category-card__content">
                  <span className="category-card__accent">{category.accent}</span>
                  <div className="category-card__bottom">
                    <div>
                      <h3 className="category-card__name">{category.name}</h3>
                      <p className="category-card__desc">{category.description}</p>
                    </div>
                    <span className="category-card__arrow" aria-hidden="true">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
