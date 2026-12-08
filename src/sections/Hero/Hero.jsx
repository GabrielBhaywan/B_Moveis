import React, { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Move3d } from 'lucide-react';
import { COMPANY } from '../../data/company';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { useReducedMotion } from '../../hooks/useMediaQuery';
import './Hero.css';

const HeroSofaScene = lazy(() =>
  import('../../components/Three/HeroSofaScene').then((module) => ({ default: module.HeroSofaScene }))
);

export function Hero() {
  const reducedMotion = useReducedMotion();
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const timer = window.setTimeout(() => setSceneReady(true), 450);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  const fadeUp = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] },
        };

  return (
    <section className="hero-section">
      <div className="hero-section__glow" aria-hidden="true" />
      <div className="hero-section__grid-bg" aria-hidden="true" />

      <div className="container hero-section__container">
        <div className="hero-section__content">
          <motion.span className="hero-section__eyebrow" {...fadeUp(0.05)}>
            B Móveis • Móveis &amp; Eletrodomésticos
          </motion.span>

          <motion.h1 className="display-title text-3d hero-section__title" {...fadeUp(0.15)}>
            Transforme sua casa em um lugar ainda mais especial.
          </motion.h1>

          <motion.p className="hero-section__subtitle" {...fadeUp(0.25)}>
            Encontre móveis e soluções para deixar cada ambiente com a sua personalidade.
          </motion.p>

          <motion.div className="hero-section__actions" {...fadeUp(0.35)}>
            <Link to="/produtos" className="btn btn-primary">
              <span>Explorar produtos</span>
              <ArrowRight size={18} />
            </Link>

            <a
              href={buildWhatsAppUrl(COMPANY.defaultMessages.consultant)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light"
            >
              <MessageCircle size={18} />
              <span>Falar com um consultor</span>
            </a>
          </motion.div>

          <motion.div className="hero-section__meta" {...fadeUp(0.45)}>
            <span>4 unidades na Bahia e em Sergipe</span>
            <span className="hero-section__dot" aria-hidden="true" />
            <span>Atendimento consultivo</span>
          </motion.div>
        </div>

        <motion.div
          className="hero-section__visual"
          initial={reducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero-section__3d-stage">
            {sceneReady ? (
              <Suspense fallback={<HeroScenePlaceholder />}>
                <HeroSofaScene />
              </Suspense>
            ) : (
              <HeroScenePlaceholder />
            )}
          </div>
          <div className="hero-section__3d-hint">
            <Move3d size={15} />
            <span>Experiência 3D interativa • Arraste para girar</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function HeroScenePlaceholder() {
  return (
    <div className="hero-3d-fallback">
      <img
        src="/images/products/sofa-boucle.jpg"
        alt="Sofá demonstrativo B Móveis"
        className="hero-3d-fallback__img"
      />
    </div>
  );
}
