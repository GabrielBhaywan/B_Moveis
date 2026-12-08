import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { CATEGORIES } from '../../data/categories';
import { COMPANY } from '../../data/company';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import './Catalog.css';

export function Catalog({ offersOnly = false }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('categoria') || 'todas';
  const initialSearch = searchParams.get('busca') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [sortBy, setSortBy] = useState('novidades');
  const productsForPage = useMemo(
    () => (offersOnly ? PRODUCTS.filter((product) => product.isOffer) : PRODUCTS),
    [offersOnly]
  );

  useEffect(() => {
    setSelectedCategory(searchParams.get('categoria') || 'todas');
    setSearchTerm(searchParams.get('busca') || '');
  }, [searchParams]);

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    const next = new URLSearchParams(searchParams);
    if (catId === 'todas') {
      next.delete('categoria');
    } else {
      next.set('categoria', catId);
    }
    setSearchParams(next, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    let list = productsForPage.filter((p) => {
      const matchCat = selectedCategory === 'todas' || p.categoryId === selectedCategory;
      const matchQuery =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.categoryName.toLowerCase().includes(query) ||
        p.shortDescription.toLowerCase().includes(query);
      return matchCat && matchQuery;
    });

    if (sortBy === 'menor-preco') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'maior-preco') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else {
      list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    }

    return list;
  }, [productsForPage, selectedCategory, searchTerm, sortBy]);

  return (
    <main className="page-offset catalog-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{offersOnly ? 'Seleção demonstrativa' : 'Catálogo Demonstrativo'}</span>
          <h1 className="display-title page-hero__title">{offersOnly ? 'Destaques B Móveis' : 'Produtos B Móveis'}</h1>
          <p className="page-hero__desc">
            Explore nossa seleção demonstrativa de móveis e eletrodomésticos. {COMPANY.priceDisclaimer}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="catalog-toolbar">
            <div className="catalog-search">
              <Search size={18} />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Pesquisar por nome ou categoria..."
                aria-label="Pesquisar produtos no catálogo"
              />
              {searchTerm && (
                <button type="button" onClick={() => setSearchTerm('')} aria-label="Limpar busca">
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="catalog-sort">
              <SlidersHorizontal size={16} />
              <label htmlFor="catalog-sort-select" className="sr-only">Ordenar por</label>
              <select
                id="catalog-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="novidades">Ordenar: Novidades</option>
                <option value="menor-preco">Ordenar: Menor preço</option>
                <option value="maior-preco">Ordenar: Maior preço</option>
              </select>
            </div>
          </div>

          <div className="catalog-filters" role="tablist" aria-label="Filtrar por categoria">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'todas'}
              className={`filter-pill ${selectedCategory === 'todas' ? 'is-active' : ''}`}
              onClick={() => handleCategoryChange('todas')}
            >
              Todas ({productsForPage.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                className={`filter-pill ${selectedCategory === cat.id ? 'is-active' : ''}`}
                onClick={() => handleCategoryChange(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="catalog-empty">
              <h3>Nenhum produto encontrado</h3>
              <p>Tente alterar o termo de busca ou limpar o filtro de categoria.</p>
              <button
                type="button"
                className="btn btn-dark"
                onClick={() => {
                  setSearchTerm('');
                  handleCategoryChange('todas');
                }}
              >
                Mostrar todos os produtos
              </button>
            </div>
          ) : (
            <div className="catalog-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
