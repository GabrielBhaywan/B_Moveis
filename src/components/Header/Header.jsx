import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  MessageCircle,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import { useStore } from '../../context/StoreContext';
import { COMPANY } from '../../data/company';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import './Header.css';

const NAV_ITEMS = [
  { label: 'Início', to: '/' },
  { label: 'Produtos', to: '/produtos' },
  { label: 'Categorias', to: '/#categorias' },
  { label: 'Ofertas', to: '/ofertas' },
  { label: 'Sobre nós', to: '/sobre' },
  { label: 'Nossas lojas', to: '/#lojas' },
  { label: 'Contato', to: '/contato' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const {
    favorites,
    cartCount,
    setIsCartOpen,
    setIsFavoritesOpen,
    setIsSearchOpen,
  } = useStore();

  const isHomeTop = pathname === '/' && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname, hash]);

  const handleNavClick = (e, to) => {
    if (to.startsWith('/#')) {
      e.preventDefault();
      const targetId = to.replace('/#', '');
      setMobileMenuOpen(false);
      if (pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${isHomeTop ? 'is-hero-overlay' : ''}`}>
        <div className="container site-header__inner">
          <Link to="/" className="site-header__logo" aria-label="B Móveis - Página inicial">
            <BrandLogo variant={isHomeTop ? 'light' : 'dark'} size="sm" />
          </Link>

          <nav className="site-header__nav" aria-label="Navegação principal">
            {NAV_ITEMS.map((item) =>
              item.to.startsWith('/#') ? (
                <a
                  key={item.label}
                  href={item.to}
                  onClick={(e) => handleNavClick(e, item.to)}
                  className="site-header__link"
                >
                  {item.label}
                </a>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `site-header__link ${isActive ? 'is-active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="site-header__actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Pesquisar produtos"
              title="Pesquisar"
            >
              <Search size={19} />
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={() => setIsFavoritesOpen(true)}
              aria-label={`Favoritos (${favorites.length})`}
              title="Favoritos"
            >
              <Heart size={19} />
              {favorites.length > 0 && <span className="icon-btn__badge">{favorites.length}</span>}
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Lista demonstrativa (${cartCount})`}
              title="Lista demonstrativa"
            >
              <ShoppingBag size={19} />
              {cartCount > 0 && <span className="icon-btn__badge">{cartCount}</span>}
            </button>

            <a
              href={buildWhatsAppUrl(COMPANY.defaultMessages.consultant)}
              target="_blank"
              rel="noopener noreferrer"
              className="site-header__whatsapp"
            >
              <MessageCircle size={17} />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              className="site-header__menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-backdrop" onClick={() => setMobileMenuOpen(false)}>
          <aside
            className="mobile-nav-drawer"
            onClick={(e) => e.stopPropagation()}
            aria-label="Menu móvel"
          >
            <div className="mobile-nav-drawer__top">
              <BrandLogo variant="dark" size="sm" />
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Fechar menu"
              >
                <X size={22} />
              </button>
            </div>

            <nav className="mobile-nav-drawer__links">
              {NAV_ITEMS.map((item) =>
                item.to.startsWith('/#') ? (
                  <a
                    key={item.label}
                    href={item.to}
                    onClick={(e) => handleNavClick(e, item.to)}
                    className="mobile-nav-drawer__link"
                  >
                    <span>{item.label}</span>
                    <ChevronRight size={16} />
                  </a>
                ) : (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `mobile-nav-drawer__link ${isActive ? 'is-active' : ''}`
                    }
                  >
                    <span>{item.label}</span>
                    <ChevronRight size={16} />
                  </NavLink>
                )
              )}
            </nav>

            <div className="mobile-nav-drawer__footer">
              <a
                href={buildWhatsAppUrl(COMPANY.defaultMessages.consultant)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                <MessageCircle size={18} />
                <span>Atendimento WhatsApp</span>
              </a>
              <p className="mobile-nav-drawer__phone">{COMPANY.contacts.whatsappDisplay}</p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
