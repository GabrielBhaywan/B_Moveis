import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import { COMPANY } from '../../data/company';
import { useReducedMotion, useIsMobile } from '../../hooks/useMediaQuery';
import './Intro.css';

export function Intro({ isVisible, onComplete }) {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const [stage, setStage] = useState(0);

  const particles = useMemo(() => {
    const count = isMobile ? 12 : 24;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 37 + 13) % 94 + 3}%`,
      top: `${(i * 53 + 7) % 88 + 6}%`,
      size: (i % 3) + 2,
      delay: (i % 6) * 0.25,
      duration: 2.8 + (i % 4) * 0.6,
    }));
  }, [isMobile]);

  useEffect(() => {
    if (!isVisible) return undefined;

    if (reducedMotion) {
      const quickTimer = setTimeout(() => {
        onComplete();
      }, 900);
      return () => clearTimeout(quickTimer);
    }

    const t1 = setTimeout(() => setStage(1), 450);
    const t2 = setTimeout(() => setStage(2), 1350);
    const t3 = setTimeout(() => setStage(3), 3400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isVisible, reducedMotion, onComplete]);

  useEffect(() => {
    if (stage === 3) {
      const finish = setTimeout(onComplete, 550);
      return () => clearTimeout(finish);
    }
    return undefined;
  }, [stage, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="intro-overlay"
          initial={{ opacity: 1 }}
          animate={{ opacity: stage === 3 ? 0 : 1, scale: stage === 3 ? 1.04 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-label="Apresentação B Móveis"
        >
          {/* Ambient crimson light */}
          <motion.div
            className="intro-glow"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1.15 }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
          />
          <div className="intro-grid" aria-hidden="true" />

          {/* Luminous particles */}
          {!reducedMotion && (
            <div className="intro-particles" aria-hidden="true">
              {particles.map((p) => (
                <span
                  key={p.id}
                  className="intro-particle"
                  style={{
                    left: p.left,
                    top: p.top,
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    animationDelay: `${p.delay}s`,
                    animationDuration: `${p.duration}s`,
                  }}
                />
              ))}
            </div>
          )}

          {/* 3D Logo & Tagline */}
          <div className="intro-center">
            <motion.div
              className="intro-logo-stage"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 28, rotateX: 22, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              transition={{ duration: 1.05, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <BrandLogo variant="light" size="lg" showSubtitle={!isMobile} />
            </motion.div>

            <motion.div
              className="intro-line"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: stage >= 1 ? 1 : 0, opacity: stage >= 1 ? 1 : 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            />

            <motion.p
              className="intro-tagline"
              initial={{ opacity: 0, y: 14, letterSpacing: isMobile ? '0.08em' : '0.18em' }}
              animate={{
                opacity: stage >= 2 ? 1 : 0,
                y: stage >= 2 ? 0 : 14,
                letterSpacing: stage >= 2 ? (isMobile ? '0.01em' : '0.06em') : (isMobile ? '0.08em' : '0.18em'),
              }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              {COMPANY.tagline}
            </motion.p>
          </div>

          <button
            type="button"
            className="intro-skip"
            onClick={onComplete}
            aria-label="Pular introdução"
          >
            <span>Pular introdução</span>
            <ArrowRight size={15} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
