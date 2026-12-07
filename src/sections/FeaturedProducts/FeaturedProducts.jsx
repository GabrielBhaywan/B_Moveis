import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import './FeaturedProducts.css';

export function FeaturedProducts() {
  const featured = PRODUCTS.filter((p) => p.isFeatured).slice(0, 6);

  return (
    <section className="section-padding featured-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">Seleção B Móveis</span>
            <h2 className="section-title featured-section__title">
              Encontre o que combina com você.
            </h2>
          </div>

          <Link to="/produtos" className="btn btn-outline-dark">
            <span>Ver catálogo completo</span>
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="featured-grid">
          {featured.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
