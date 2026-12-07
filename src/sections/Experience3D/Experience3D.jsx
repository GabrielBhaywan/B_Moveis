import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Rotate3d, ArrowRight } from 'lucide-react';
import { ArmchairShowcaseScene } from '../../components/Three/ArmchairShowcaseScene';
import './Experience3D.css';

const FINISH_OPTIONS = [
  { id: 'carmim', name: 'Carmim B Móveis', color: '#9B1D2C' },
  { id: 'grafite', name: 'Grafite Urbano', color: '#2B2D35' },
  { id: 'boucle', name: 'Bouclé Areia', color: '#E6DFD3' },
];

export function Experience3D() {
  const [selectedFinish, setSelectedFinish] = useState(FINISH_OPTIONS[0]);

  return (
    <section className="section-padding exp3d-section">
      <div className="container">
        <div className="exp3d-card">
          <motion.div
            className="exp3d-card__info"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow">Design &amp; Profundidade</span>
            <h2 className="section-title exp3d-card__title">
              Cada detalhe pensado para valorizar o seu espaço.
            </h2>
            <p className="exp3d-card__desc">
              Explore nossa poltrona demonstrativa em 360°, teste acabamentos e sinta a atenção aos volumes, curvas e materiais que levamos para a sua casa.
            </p>

            <div className="exp3d-swatches">
              <span className="exp3d-swatches__label">
                Acabamento ilustrativo: <strong>{selectedFinish.name}</strong>
              </span>
              <div className="exp3d-swatches__list">
                {FINISH_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`exp3d-swatch ${selectedFinish.id === opt.id ? 'is-active' : ''}`}
                    style={{ backgroundColor: opt.color }}
                    onClick={() => setSelectedFinish(opt)}
                    aria-label={`Selecionar acabamento ${opt.name}`}
                    title={opt.name}
                  />
                ))}
              </div>
            </div>

            <div className="exp3d-card__cta">
              <Link to="/produto/poltrona-curva-carmim" className="btn btn-primary">
                <span>Ver peça no catálogo</span>
                <ArrowRight size={17} />
              </Link>
            </div>
          </motion.div>

          <div className="exp3d-card__stage">
            <ArmchairShowcaseScene fabricColor={selectedFinish.color} />
            <div className="exp3d-card__badge">
              <Rotate3d size={15} />
              <span>Gire com o mouse ou toque</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
