import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  X,
  Search,
  Heart,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/products';
import { COMPANY } from '../../data/company';
import { formatCurrencyBRL } from '../../utils/formatters';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import './StoreDrawers.css';

export function StoreDrawers() {
  const {
    favorites,
    toggleFavorite,
    cart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    isFavoritesOpen,
    setIsFavoritesOpen,
    isSearchOpen,
    setIsSearchOpen,
  } = useStore();

  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const favoriteProducts = useMemo(
    () => PRODUCTS.filter((p) => favorites.includes(p.id)),
    [favorites]
  );

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 5);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setIsSearchOpen(false);
    navigate(`/produtos?busca=${encodeURIComponent(query.trim())}`);
  };

  const buildCartWhatsAppUrl = () => {
    const lines = cart
      .map((item) => `- ${item.quantity}x ${item.name}`)
      .join('\n');
    const message = `Olá! Montei uma lista de interesse no site da B Móveis e gostaria de consultar valores e disponibilidade:\n\n${lines}`;
    return buildWhatsAppUrl(message);
  };

  return (
    <>
      {/* Search Modal */}
      {isSearchOpen && (
        <div className="drawer-backdrop drawer-backdrop--center" onClick={() => setIsSearchOpen(false)}>
          <div className="search-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Pesquisar produtos">
            <form onSubmit={handleSearchSubmit} className="search-modal__form">
              <Search size={20} className="search-modal__icon" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar sofá, cama, geladeira, mesa..."
                className="search-modal__input"
              />
              <button type="button" className="icon-btn" onClick={() => setIsSearchOpen(false)} aria-label="Fechar busca">
                <X size={20} />
              </button>
            </form>

            <div className="search-modal__results">
              {searchResults.length === 0 ? (
                <p className="drawer-empty">Nenhum produto encontrado para "{query}".</p>
              ) : (
                searchResults.map((item) => (
                  <Link
                    key={item.id}
                    to={`/produto/${item.slug}`}
                    className="search-result-item"
                    onClick={() => setIsSearchOpen(false)}
                  >
                    <img src={item.image} alt={item.name} className="search-result-item__img" />
                    <div>
                      <h4>{item.name}</h4>
                      <span>{item.categoryName} • {formatCurrencyBRL(item.price)}</span>
                    </div>
                    <ArrowRight size={16} />
                  </Link>
                ))
              )}
            </div>

            <div className="search-modal__footer">
              <button type="button" onClick={handleSearchSubmit} className="btn btn-dark" style={{ width: '100%' }}>
                Ver resultados no catálogo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Favorites Drawer */}
      {isFavoritesOpen && (
        <div className="drawer-backdrop" onClick={() => setIsFavoritesOpen(false)}>
          <aside className="side-drawer" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Favoritos">
            <div className="side-drawer__header">
              <div className="side-drawer__title">
                <Heart size={20} className="text-red" />
                <h3>Favoritos ({favoriteProducts.length})</h3>
              </div>
              <button type="button" className="icon-btn" onClick={() => setIsFavoritesOpen(false)} aria-label="Fechar favoritos">
                <X size={20} />
              </button>
            </div>

            <div className="side-drawer__body">
              {favoriteProducts.length === 0 ? (
                <div className="drawer-empty-state">
                  <Heart size={36} />
                  <p>Você ainda não salvou nenhum produto nos favoritos.</p>
                  <Link to="/produtos" className="btn btn-dark" onClick={() => setIsFavoritesOpen(false)}>
                    Explorar catálogo
                  </Link>
                </div>
              ) : (
                favoriteProducts.map((item) => (
                  <div key={item.id} className="drawer-item">
                    <img src={item.image} alt={item.name} className="drawer-item__img" />
                    <div className="drawer-item__info">
                      <Link to={`/produto/${item.slug}`} onClick={() => setIsFavoritesOpen(false)}>
                        <h4>{item.name}</h4>
                      </Link>
                      <span className="drawer-item__price">{formatCurrencyBRL(item.price)}</span>
                      <span className="drawer-item__note">{COMPANY.priceDisclaimer}</span>
                    </div>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => toggleFavorite(item.id)}
                      aria-label={`Remover ${item.name} dos favoritos`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Demo Cart Drawer */}
      {isCartOpen && (
        <div className="drawer-backdrop" onClick={() => setIsCartOpen(false)}>
          <aside className="side-drawer" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Carrinho demonstrativo">
            <div className="side-drawer__header">
              <div className="side-drawer__title">
                <ShoppingBag size={20} className="text-red" />
                <h3>Lista Demonstrativa ({cart.length})</h3>
              </div>
              <button type="button" className="icon-btn" onClick={() => setIsCartOpen(false)} aria-label="Fechar carrinho demonstrativo">
                <X size={20} />
              </button>
            </div>

            <div className="side-drawer__notice">
              <strong>Modo demonstrativo:</strong> esta lista não realiza pagamentos online. Use-a para organizar seus itens e consultar nossa equipe pelo WhatsApp.
            </div>

            <div className="side-drawer__body">
              {cart.length === 0 ? (
                <div className="drawer-empty-state">
                  <ShoppingBag size={36} />
                  <p>Sua lista demonstrativa está vazia.</p>
                  <Link to="/produtos" className="btn btn-dark" onClick={() => setIsCartOpen(false)}>
                    Ver produtos
                  </Link>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="drawer-item">
                    <img src={item.image} alt={item.name} className="drawer-item__img" />
                    <div className="drawer-item__info">
                      <h4>{item.name}</h4>
                      <span className="drawer-item__price">
                        {formatCurrencyBRL(item.price * item.quantity)}
                      </span>
                      <div className="qty-controls">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, -1)}
                          aria-label="Diminuir quantidade"
                        >
                          <Minus size={13} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, 1)}
                          aria-label="Aumentar quantidade"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remover ${item.name}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="side-drawer__footer">
                <div className="side-drawer__subtotal">
                  <span>Subtotal ilustrativo</span>
                  <strong>{formatCurrencyBRL(cartSubtotal)}</strong>
                </div>
                <p className="drawer-item__note" style={{ marginBottom: '0.85rem' }}>
                  {COMPANY.priceDisclaimer}
                </p>
                <a
                  href={buildCartWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                >
                  <MessageCircle size={18} />
                  <span>Consultar lista no WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={clearCart}
                  className="side-drawer__clear"
                >
                  Limpar lista
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
