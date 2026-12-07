import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Heart,
  ShoppingBag,
  MessageCircle,
  Info,
} from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { COMPANY } from '../../data/company';
import { useStore } from '../../context/StoreContext';
import { formatCurrencyBRL } from '../../utils/formatters';
import { buildProductWhatsAppUrl } from '../../utils/whatsapp';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import './ProductDetails.css';

export function ProductDetails() {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug);
  const { isFavorite, toggleFavorite, addToCart } = useStore();
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
    window.scrollTo(0, 0);
  }, [slug]);

  if (!product) {
    return (
      <main className="page-offset section-padding">
        <div className="container" style={{ textAlign: 'center', paddingBlock: '4rem' }}>
          <h1 className="section-title">Produto não encontrado</h1>
          <p style={{ marginTop: '1rem', color: 'var(--color-slate)' }}>
            O item solicitado não está disponível neste catálogo demonstrativo.
          </p>
          <Link to="/produtos" className="btn btn-dark" style={{ marginTop: '1.5rem' }}>
            <ArrowLeft size={17} />
            <span>Voltar ao catálogo</span>
          </Link>
        </div>
      </main>
    );
  }

  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const related = PRODUCTS.filter(
    (p) => p.categoryId === product.categoryId && p.id !== product.id
  ).slice(0, 3);
  const favorite = isFavorite(product.id);

  return (
    <main className="page-offset product-details-page">
      <div className="container">
        <div className="product-breadcrumb">
          <Link to="/produtos" className="product-back-link">
            <ArrowLeft size={16} />
            <span>Voltar ao catálogo</span>
          </Link>
          <span>/</span>
          <Link to={`/produtos?categoria=${product.categoryId}`}>{product.categoryName}</Link>
          <span>/</span>
          <strong>{product.name}</strong>
        </div>

        <div className="product-detail-grid">
          {/* Gallery */}
          <div className="product-gallery">
            <div className="product-gallery__main">
              <img
                src={gallery[activeImage]}
                alt={`${product.name} - imagem ${activeImage + 1}`}
                className="product-img-clean"
              />
            </div>

            {gallery.length > 1 && (
              <div className="product-gallery__thumbs">
                {gallery.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`product-gallery__thumb ${activeImage === idx ? 'is-active' : ''}`}
                    onClick={() => setActiveImage(idx)}
                    aria-label={`Ver imagem ${idx + 1}`}
                  >
                    <img src={img} alt="" className="product-img-clean" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="product-detail-info">
            <span className="eyebrow">{product.categoryName}</span>
            <h1 className="section-title product-detail-info__title">{product.name}</h1>

            <div className="product-detail-pricing">
              {product.originalPrice && (
                <span className="product-detail-pricing__old">
                  {formatCurrencyBRL(product.originalPrice)}
                </span>
              )}
              <span className="product-detail-pricing__current">
                {formatCurrencyBRL(product.price)}
              </span>
              <span className="product-detail-pricing__disclaimer">
                <Info size={14} />
                <span>{COMPANY.priceDisclaimer}</span>
              </span>
            </div>

            <p className="product-detail-info__desc">{product.description}</p>

            <div className="product-detail-actions">
              <a
                href={buildProductWhatsAppUrl(product.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle size={18} />
                <span>Consultar pelo WhatsApp</span>
              </a>

              <button
                type="button"
                className="btn btn-dark"
                onClick={() => addToCart(product, 1)}
              >
                <ShoppingBag size={18} />
                <span>Adicionar à lista</span>
              </button>

              <button
                type="button"
                className={`btn btn-outline-dark ${favorite ? 'is-favorited' : ''}`}
                onClick={() => toggleFavorite(product.id)}
              >
                <Heart size={18} fill={favorite ? 'currentColor' : 'none'} />
                <span>{favorite ? 'Favoritado' : 'Favoritar'}</span>
              </button>
            </div>

            <div className="product-specs">
              <h3>Características Ilustrativas</h3>
              <dl className="product-specs__list">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="product-specs__row">
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="related-products">
            <h2 className="section-title" style={{ marginBottom: '2rem' }}>
              Produtos relacionados
            </h2>
            <div className="catalog-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
