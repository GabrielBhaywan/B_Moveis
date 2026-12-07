import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, MessageCircle, Clock } from 'lucide-react';
import { STORES } from '../../data/stores';
import { buildStoreWhatsAppUrl } from '../../utils/whatsapp';
import './StoresSection.css';

export function StoresSection() {
  return (
    <section id="lojas" className="section-padding stores-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">Presença Regional</span>
            <h2 className="section-title stores-section__title">
              Nossas Lojas
            </h2>
          </div>
          <p className="stores-section__lead">
            Estamos presentes em Sergipe e na Bahia. Consulte nossa equipe para confirmar o endereço exato e o horário da unidade mais próxima de você.
          </p>
        </div>

        <div className="stores-grid">
          {STORES.map((store, idx) => (
            <motion.article
              key={store.id}
              className="store-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="store-card__top">
                <div className="store-card__icon">
                  <MapPin size={20} />
                </div>
                <span className="store-card__uf">{store.state}</span>
              </div>

              <h3 className="store-card__name">{store.name}</h3>
              <p className="store-card__city">{store.fullLocation}</p>

              <div className="store-card__meta">
                <div className="store-card__meta-item">
                  <MapPin size={14} />
                  <span>{store.addressPlaceholder}</span>
                </div>
                <div className="store-card__meta-item">
                  <Clock size={14} />
                  <span>{store.hoursPlaceholder}</span>
                </div>
              </div>

              <a
                href={buildStoreWhatsAppUrl(store.fullLocation)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-dark store-card__btn"
              >
                <MessageCircle size={16} />
                <span>Consultar localização</span>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
