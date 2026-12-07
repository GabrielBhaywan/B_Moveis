import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, MessageCircle, Eye } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { COMPANY } from '../../data/company';
import { formatCurrencyBRL } from '../../utils/formatters';
import { buildProductWhatsAppUrl } from '../../utils/whatsapp';
import { useIsMobile, useReducedMotion } from '../../hooks/useMediaQuery';
import './ProductCard.css';

export function ProductCard({ product }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const { isFavorite, toggleFavorite, addToCart } = useStore();
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();

  const favorite = isFavorite(product.id);

  const handlePointerMove = (e) => {
    if (isMobile || reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 6,
      ry: (x - 0.5) * 6,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <article
      ref={cardRef}
      className="product-card"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{
        transform:
          !isMobile && !reducedMotion
            ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
            : undefined,
      }}
    >
      <div className="product-card__media">
        <Link to={`/produto/${product.slug}`} className="product-card__img-link" aria-label={`Ver ${product.name}`}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="product-img-clean"
          />
        </Link>

        <div className="product-card__badges">
          <span className="product-card__category">{product.categoryName}</span>
          {product.isOffer && product.offerBadge && (
            <span className="product-card__offer-tag">{product.offerBadge}</span>
          )}
        </div>

        <button
          type="button"
          className={`product-card__fav ${favorite ? 'is-active' : ''}`}
          onClick={() => toggleFavorite(product.id)}
          aria-label={favorite ? `Remover ${product.name} dos favoritos` : `Favoritar ${product.name}`}
          title={favorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
        >
          <Heart size={17} fill={favorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="product-card__body">
        <Link to={`/produto/${product.slug}`} className="product-card__title-link">
          <h3 className="product-card__title">{product.name}</h3>
        </Link>

        <p className="product-card__desc">{product.shortDescription}</p>

        <div className="product-card__pricing">
          {product.originalPrice && (
            <span className="product-card__old-price">
              {formatCurrencyBRL(product.originalPrice)}
            </span>
          )}
          <span className="product-card__price">{formatCurrencyBRL(product.price)}</span>
          <span className="product-card__disclaimer">{COMPANY.priceDisclaimer}</span>
        </div>

        <div className="product-card__actions">
          <Link to={`/produto/${product.slug}`} className="product-card__btn-details">
            <Eye size={15} />
            <span>Detalhes</span>
          </Link>

          <button
            type="button"
            className="product-card__btn-cart"
            onClick={() => addToCart(product, 1)}
            aria-label={`Adicionar ${product.name} à lista demonstrativa`}
            title="Adicionar à lista demonstrativa"
          >
            <ShoppingBag size={15} />
          </button>

          <a
            href={buildProductWhatsAppUrl(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="product-card__btn-wa"
            aria-label={`Consultar ${product.name} pelo WhatsApp`}
            title="Consultar no WhatsApp"
          >
            <MessageCircle size={15} />
            <span>Consultar</span>
          </a>
        </div>
      </div>
    </article>
  );
}
