import {
  COMPANY_INFO,
  CATEGORIES,
  DIFFERENTIALS,
  PRODUCTS,
  STORES,
  getWhatsAppUrl
} from './data/storeData.js';

const STORAGE_FAVS = 'bmoveis_e1_favs';
const STORAGE_CART = 'bmoveis_e1_cart';
const INTRO_KEY = 'bmoveis_e1_intro_seen';

const state = {
  favorites: JSON.parse(localStorage.getItem(STORAGE_FAVS) || '[]'),
  cart: JSON.parse(localStorage.getItem(STORAGE_CART) || '[]'),
  catalogCategory: 'all',
  catalogSearch: '',
  catalogSort: 'featured'
};

const appRoot = document.getElementById('app-root');
const siteHeader = document.getElementById('site-header');
const siteFooter = document.getElementById('site-footer');

function formatPrice(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function saveFavorites() {
  localStorage.setItem(STORAGE_FAVS, JSON.stringify(state.favorites));
  updateBadges();
}

function saveCart() {
  localStorage.setItem(STORAGE_CART, JSON.stringify(state.cart));
  updateBadges();
}

function toggleFavorite(productId) {
  const idx = state.favorites.indexOf(productId);
  if (idx >= 0) state.favorites.splice(idx, 1);
  else state.favorites.push(productId);
  saveFavorites();
  renderCurrentRoute();
  renderFavoritesDrawer();
}

function addToCart(productId) {
  const existing = state.cart.find((item) => item.id === productId);
  if (existing) existing.qty += 1;
  else state.cart.push({ id: productId, qty: 1 });
  saveCart();
  renderCartDrawer();
  openDrawer('cart-drawer');
}

function updateCartQty(productId, delta) {
  const item = state.cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.id !== productId);
  }
  saveCart();
  renderCartDrawer();
}

function updateBadges() {
  const favBadge = document.getElementById('favorites-count');
  const cartBadge = document.getElementById('cart-count');
  const favCount = state.favorites.length;
  const cartCount = state.cart.reduce((sum, i) => sum + i.qty, 0);

  if (favBadge) {
    favBadge.textContent = String(favCount);
    favBadge.hidden = favCount === 0;
  }
  if (cartBadge) {
    cartBadge.textContent = String(cartCount);
    cartBadge.hidden = cartCount === 0;
  }
}

function renderProductCard(product) {
  const isFav = state.favorites.includes(product.id);
  const waUrl = getWhatsAppUrl(
    `Olá! Acessei o site da B Móveis e gostaria de saber mais sobre o produto ${product.name}.`
  );

  return `
    <article class="product-card">
      <div class="product-media">
        <a href="#/produto/${product.id}" aria-label="Ver detalhes de ${product.name}">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
        </a>
        ${product.isOffer ? '<span class="product-badge">Oferta ilustrativa</span>' : ''}
        <button
          class="fav-toggle ${isFav ? 'is-active' : ''}"
          type="button"
          data-fav-id="${product.id}"
          aria-label="${isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}"
        >
          ${isFav ? '♥' : '♡'}
        </button>
      </div>
      <div class="product-body">
        <span class="product-cat">${product.categoryName}</span>
        <h3 class="product-title">
          <a href="#/produto/${product.id}">${product.name}</a>
        </h3>
        <div class="product-price-wrap">
          ${product.oldPrice ? `<span class="product-old-price">${formatPrice(product.oldPrice)}</span>` : ''}
          <span class="product-price">${formatPrice(product.price)}</span>
          <span class="price-note">${COMPANY_INFO.priceDisclaimer}</span>
        </div>
        <div class="product-actions">
          <a href="#/produto/${product.id}" class="btn btn-outline btn-sm">Detalhes</a>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">WhatsApp</a>
        </div>
      </div>
    </article>
  `;
}

function renderHome() {
  const featured = PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);
  const offers = PRODUCTS.filter((p) => p.isOffer).slice(0, 4);

  return `
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <span class="hero-eyebrow">B Móveis • Prévia Comercial</span>
          <h1>Transforme sua casa em um lugar ainda mais especial.</h1>
          <p>Encontre móveis e soluções para deixar cada ambiente com a sua personalidade.</p>
          <div class="hero-actions">
            <a href="#/catalogo" class="btn btn-primary">Explorar produtos</a>
            <a
              href="${getWhatsAppUrl('Olá! Gostaria de falar com um consultor da B Móveis.')}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-outline"
              style="color:#fff;border-color:rgba(255,255,255,0.35)"
            >
              Falar com um consultor
            </a>
          </div>
        </div>
        <div class="hero-visual">
          <div class="hero-card">
            <img src="./assets/images/products/sofa.webp" alt="Sofá em destaque B Móveis" />
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Encontre o que combina com você.</h2>
            <p class="section-subtitle">Seleção demonstrativa de móveis e eletrodomésticos para cada ambiente.</p>
          </div>
          <a href="#/catalogo" class="btn btn-outline">Ver catálogo completo</a>
        </div>
        <div class="grid-4">
          ${featured.map(renderProductCard).join('')}
        </div>
      </div>
    </section>

    <section class="section section-white" id="categorias">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Categorias</h2>
            <p class="section-subtitle">Navegue pelos ambientes e encontre o que sua casa precisa.</p>
          </div>
        </div>
        <div class="grid-5">
          ${CATEGORIES.map(
            (cat) => `
            <a href="#/catalogo?categoria=${cat.id}" class="category-card">
              <img src="${cat.image}" alt="${cat.name}" loading="lazy" />
              <div class="category-info">
                <h3>${cat.name}</h3>
                <p>${cat.description}</p>
              </div>
            </a>
          `
          ).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Ofertas em Destaque</h2>
            <p class="section-subtitle">${COMPANY_INFO.offerDisclaimer}</p>
          </div>
          <a href="#/ofertas" class="btn btn-outline">Ver todas as ofertas</a>
        </div>
        <div class="grid-4">
          ${offers.map(renderProductCard).join('')}
        </div>
      </div>
    </section>

    <section class="section section-dark">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Diferenciais B Móveis</h2>
            <p class="section-subtitle">Compromisso com atendimento próximo, qualidade e suporte em cada etapa.</p>
          </div>
        </div>
        <div class="grid-3">
          ${DIFFERENTIALS.map(
            (diff, i) => `
            <div class="info-card">
              <div class="info-icon">0${i + 1}</div>
              <h3>${diff.title}</h3>
              <p class="section-subtitle">${diff.description}</p>
            </div>
          `
          ).join('')}
        </div>
      </div>
    </section>

    <section class="section section-white">
      <div class="container grid-2" style="align-items:center;">
        <div>
          <h2>Sobre a B Móveis</h2>
          <p class="section-subtitle" style="margin-bottom:1rem;">${COMPANY_INFO.description}</p>
          <p class="section-subtitle" style="margin-bottom:1.5rem;">
            Com unidades na Bahia e em Sergipe, oferecemos móveis para sala, quarto, cozinha e eletrodomésticos
            com atendimento dedicado.
          </p>
          <a href="#/sobre" class="btn btn-dark">Conhecer nossa história</a>
        </div>
        <div class="hero-card" style="background:#f8f7f4;border-color:var(--border);">
          <img src="./assets/images/products/mesa-jantar.webp" alt="Ambiente B Móveis" loading="lazy" />
        </div>
      </div>
    </section>

    <section class="section" id="lojas">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Nossas Lojas</h2>
            <p class="section-subtitle">Confira nossas unidades confirmadas. Endereços completos serão adicionados em breve.</p>
          </div>
        </div>
        <div class="grid-4">
          ${STORES.map(
            (store) => `
            <article class="info-card">
              <span class="product-cat">${store.state}</span>
              <h3>${store.name}</h3>
              <p style="font-weight:600;margin:0.25rem 0;">${store.city} — ${store.state}</p>
              <p class="section-subtitle" style="font-size:0.86rem;margin-bottom:1rem;">${store.addressPlaceholder}</p>
              <a
                href="${getWhatsAppUrl(`Olá! Gostaria de informações sobre a ${store.name} (${store.city} - ${store.state}).`)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-outline btn-sm btn-full"
              >
                Consultar localização
              </a>
            </article>
          `
          ).join('')}
        </div>
      </div>
    </section>

    <section class="section section-white">
      <div class="container" style="text-align:center;max-width:720px;">
        <h2>Acompanhe a B Móveis no Instagram</h2>
        <p class="section-subtitle" style="margin:0.75rem auto 1.5rem;">
          Novidades, inspirações de ambientes e atendimento direto pelo nosso perfil oficial ${COMPANY_INFO.instagramHandle}.
        </p>
        <a href="${COMPANY_INFO.instagramUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-dark">
          Conheça nosso Instagram
        </a>
      </div>
    </section>

    <section class="section section-dark" style="text-align:center;">
      <div class="container" style="max-width:700px;">
        <h2 style="font-size:clamp(1.8rem,3.5vw,2.6rem);">Seu próximo ambiente começa aqui.</h2>
        <p class="section-subtitle" style="margin:0.85rem auto 1.75rem;">
          Explore nosso catálogo demonstrativo ou converse agora mesmo com a equipe da B Móveis.
        </p>
        <a
          href="${getWhatsAppUrl('Olá! Gostaria de falar com a B Móveis.')}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary"
        >
          Fale com a B Móveis
        </a>
      </div>
    </section>
  `;
}

function getFilteredProducts() {
  let list = [...PRODUCTS];
  if (state.catalogCategory !== 'all') {
    list = list.filter((p) => p.categoryId === state.catalogCategory);
  }
  if (state.catalogSearch.trim()) {
    const q = state.catalogSearch.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q)
    );
  }
  if (state.catalogSort === 'price-asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (state.catalogSort === 'price-desc') {
    list.sort((a, b) => b.price - a.price);
  } else if (state.catalogSort === 'newest') {
    list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
  }
  return list;
}

function renderCatalog() {
  const filtered = getFilteredProducts();

  return `
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h1>Catálogo de Produtos</h1>
            <p class="section-subtitle">${COMPANY_INFO.priceDisclaimer}</p>
          </div>
        </div>

        <div class="catalog-toolbar">
          <div class="filter-pills">
            <button class="pill-btn ${state.catalogCategory === 'all' ? 'is-active' : ''}" data-cat="all" type="button">Todos</button>
            ${CATEGORIES.map(
              (c) => `
              <button class="pill-btn ${state.catalogCategory === c.id ? 'is-active' : ''}" data-cat="${c.id}" type="button">
                ${c.name}
              </button>
            `
            ).join('')}
          </div>

          <div class="catalog-inputs">
            <input
              id="catalog-search-input"
              class="input"
              type="search"
              placeholder="Buscar produto..."
              value="${state.catalogSearch}"
            />
            <select id="catalog-sort-select" class="select" aria-label="Ordenar produtos">
              <option value="featured" ${state.catalogSort === 'featured' ? 'selected' : ''}>Destaques</option>
              <option value="newest" ${state.catalogSort === 'newest' ? 'selected' : ''}>Novidades</option>
              <option value="price-asc" ${state.catalogSort === 'price-asc' ? 'selected' : ''}>Menor preço</option>
              <option value="price-desc" ${state.catalogSort === 'price-desc' ? 'selected' : ''}>Maior preço</option>
            </select>
          </div>
        </div>

        <div class="grid-4" id="catalog-grid">
          ${
            filtered.length
              ? filtered.map(renderProductCard).join('')
              : '<p class="section-subtitle">Nenhum produto encontrado para os filtros selecionados.</p>'
          }
        </div>
      </div>
    </section>
  `;
}

function renderProductDetail(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) {
    return `
      <section class="section">
        <div class="container">
          <h1>Produto não encontrado</h1>
          <a href="#/catalogo" class="btn btn-primary">Voltar ao catálogo</a>
        </div>
      </section>
    `;
  }

  const related = PRODUCTS.filter(
    (p) => p.categoryId === product.categoryId && p.id !== product.id
  ).slice(0, 4);
  const waUrl = getWhatsAppUrl(
    `Olá! Acessei o site da B Móveis e gostaria de saber mais sobre o produto ${product.name}.`
  );

  return `
    <section class="section">
      <div class="container">
        <p style="margin-bottom:1.5rem;">
          <a href="#/catalogo" class="btn btn-outline btn-sm">&larr; Voltar ao catálogo</a>
        </p>

        <div class="detail-grid">
          <div>
            <div class="detail-gallery-main">
              <img id="detail-main-img" src="${product.gallery[0]}" alt="${product.name}" />
            </div>
            ${
              product.gallery.length > 1
                ? `<div class="detail-thumbs">
                    ${product.gallery
                      .map(
                        (img, idx) => `
                      <button class="detail-thumb ${idx === 0 ? 'is-active' : ''}" type="button" data-thumb-src="${img}">
                        <img src="${img}" alt="${product.name} miniatura ${idx + 1}" />
                      </button>
                    `
                      )
                      .join('')}
                  </div>`
                : ''
            }
          </div>

          <div>
            <span class="product-cat">${product.categoryName}</span>
            <h1 style="font-size:clamp(1.75rem,3vw,2.4rem);">${product.name}</h1>
            <div style="margin:1rem 0 1.25rem;">
              ${product.oldPrice ? `<span class="product-old-price">${formatPrice(product.oldPrice)}</span>` : ''}
              <span class="product-price" style="font-size:1.65rem;">${formatPrice(product.price)}</span>
              <span class="price-note">${COMPANY_INFO.priceDisclaimer}</span>
            </div>
            <p class="section-subtitle" style="margin-bottom:1.25rem;">${product.description}</p>

            <h3>Características ilustrativas</h3>
            <ul class="specs-list">
              ${product.specs.map((s) => `<li>${s}</li>`).join('')}
            </ul>

            <div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:1.75rem;">
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                Consultar pelo WhatsApp
              </a>
              <button type="button" class="btn btn-dark" data-add-cart="${product.id}">
                Adicionar à lista demonstrativa
              </button>
              <button type="button" class="btn btn-outline" data-fav-id="${product.id}">
                ${state.favorites.includes(product.id) ? 'Remover dos favoritos' : 'Favoritar'}
              </button>
            </div>
          </div>
        </div>

        ${
          related.length
            ? `<div style="margin-top:4rem;">
                <h2>Produtos relacionados</h2>
                <div class="grid-4" style="margin-top:1.5rem;">
                  ${related.map(renderProductCard).join('')}
                </div>
              </div>`
            : ''
        }
      </div>
    </section>
  `;
}

function renderOffers() {
  const offers = PRODUCTS.filter((p) => p.isOffer);
  return `
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h1>Ofertas Demonstrativas</h1>
            <p class="section-subtitle">${COMPANY_INFO.offerDisclaimer}</p>
          </div>
        </div>
        <div class="grid-4">
          ${offers.map(renderProductCard).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderAbout() {
  return `
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h1>Sobre a B Móveis</h1>
            <p class="section-subtitle">${COMPANY_INFO.description}</p>
          </div>
        </div>

        <div class="grid-3" style="margin-bottom:3rem;">
          ${DIFFERENTIALS.map(
            (d, i) => `
            <div class="info-card">
              <div class="info-icon">0${i + 1}</div>
              <h3>${d.title}</h3>
              <p class="section-subtitle">${d.description}</p>
            </div>
          `
          ).join('')}
        </div>

        <h2 id="lojas" style="margin-bottom:1.25rem;">Nossas Unidades</h2>
        <div class="grid-4">
          ${STORES.map(
            (s) => `
            <div class="info-card">
              <span class="product-cat">${s.state}</span>
              <h3>${s.name}</h3>
              <p>${s.city} — ${s.state}</p>
              <p class="section-subtitle" style="font-size:0.85rem;">${s.addressPlaceholder}</p>
            </div>
          `
          ).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderContact() {
  return `
    <section class="section">
      <div class="container grid-2">
        <div>
          <h1>Fale com a B Móveis</h1>
          <p class="section-subtitle" style="margin-bottom:1.5rem;">
            Atendimento direto pelos nossos canais oficiais.
          </p>
          <div class="info-card" style="display:grid;gap:0.85rem;margin-bottom:1.5rem;">
            <div><strong>WhatsApp:</strong> <a href="${getWhatsAppUrl()}" target="_blank" rel="noopener noreferrer">${COMPANY_INFO.whatsappDisplay}</a></div>
            <div><strong>E-mail:</strong> <a href="mailto:${COMPANY_INFO.email}">${COMPANY_INFO.email}</a></div>
            <div><strong>Instagram:</strong> <a href="${COMPANY_INFO.instagramUrl}" target="_blank" rel="noopener noreferrer">${COMPANY_INFO.instagramHandle}</a></div>
          </div>
          <a href="${getWhatsAppUrl('Olá! Gostaria de atendimento da B Móveis.')}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            Iniciar conversa no WhatsApp
          </a>
        </div>

        <div class="info-card">
          <h3>Formulário Demonstrativo</h3>
          <p class="section-subtitle" style="font-size:0.86rem;margin-bottom:1rem;">
            Este formulário é apenas demonstrativo (sem envio para servidor). Para atendimento imediato, utilize o WhatsApp.
          </p>
          <form id="demo-contact-form" style="display:grid;gap:0.85rem;">
            <input class="input" type="text" placeholder="Seu nome" required />
            <input class="input" type="tel" placeholder="Seu telefone / WhatsApp" required />
            <textarea class="input" rows="4" style="border-radius:16px;" placeholder="Como podemos ajudar?"></textarea>
            <button type="submit" class="btn btn-dark">Enviar mensagem demonstrativa</button>
          </form>
          <p id="demo-form-feedback" style="color:var(--red);font-weight:600;margin-top:0.75rem;" hidden>
            Formulário demonstrativo registrado localmente. Para atendimento real, clique em "Iniciar conversa no WhatsApp".
          </p>
        </div>
      </div>
    </section>
  `;
}

function renderFooter() {
  siteFooter.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="brand-link" style="margin-bottom:0.85rem;">
            <img src="./assets/images/bmoveis-logo.png" alt="B Móveis" class="brand-logo" />
            <span>B Móveis</span>
          </div>
          <p style="font-size:0.9rem;color:rgba(255,255,255,0.7);">${COMPANY_INFO.description}</p>
        </div>
        <div>
          <h4 style="color:#fff;">Navegação</h4>
          <ul class="footer-links">
            <li><a href="#/">Início</a></li>
            <li><a href="#/catalogo">Produtos</a></li>
            <li><a href="#/ofertas">Ofertas</a></li>
            <li><a href="#/sobre">Sobre nós</a></li>
            <li><a href="#/contato">Contato</a></li>
          </ul>
        </div>
        <div>
          <h4 style="color:#fff;">Categorias</h4>
          <ul class="footer-links">
            ${CATEGORIES.map((c) => `<li><a href="#/catalogo?categoria=${c.id}">${c.name}</a></li>`).join('')}
          </ul>
        </div>
        <div>
          <h4 style="color:#fff;">Contato & Unidades</h4>
          <ul class="footer-links">
            <li><a href="${getWhatsAppUrl()}" target="_blank" rel="noopener noreferrer">WhatsApp: ${COMPANY_INFO.whatsappDisplay}</a></li>
            <li><a href="mailto:${COMPANY_INFO.email}">${COMPANY_INFO.email}</a></li>
            <li><a href="${COMPANY_INFO.instagramUrl}" target="_blank" rel="noopener noreferrer">Instagram: ${COMPANY_INFO.instagramHandle}</a></li>
            <li style="font-size:0.82rem;color:rgba(255,255,255,0.6);">Carira-SE • Jeremoabo-BA • Pedro Alexandre-BA • Malhada Nova-BA</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© B Móveis — Todos os direitos reservados.</span>
        <span>Prévia comercial demonstrativa (Etapa 1 — HTML, CSS e JS puro)</span>
      </div>
    </div>
  `;
}

function renderFavoritesDrawer() {
  const container = document.getElementById('favorites-list');
  if (!container) return;
  const items = PRODUCTS.filter((p) => state.favorites.includes(p.id));
  if (!items.length) {
    container.innerHTML = '<p class="section-subtitle">Você ainda não favoritou nenhum produto.</p>';
    return;
  }
  container.innerHTML = items
    .map(
      (p) => `
      <div class="quick-item" style="justify-content:space-between;border-bottom:1px solid var(--border);padding:0.75rem 0;">
        <a href="#/produto/${p.id}" style="display:flex;align-items:center;gap:0.75rem;" data-close-favorites>
          <img src="${p.image}" alt="${p.name}" />
          <div>
            <div style="font-weight:600;">${p.name}</div>
            <div style="font-size:0.85rem;color:var(--red);">${formatPrice(p.price)}</div>
          </div>
        </a>
        <button class="btn btn-outline btn-sm" type="button" data-fav-id="${p.id}">Remover</button>
      </div>
    `
    )
    .join('');
}

function renderCartDrawer() {
  const listEl = document.getElementById('cart-list');
  const footerEl = document.getElementById('cart-footer');
  if (!listEl || !footerEl) return;

  if (!state.cart.length) {
    listEl.innerHTML = '<p class="section-subtitle">Sua lista demonstrativa está vazia.</p>';
    footerEl.innerHTML = '';
    return;
  }

  let subtotal = 0;
  listEl.innerHTML = state.cart
    .map((entry) => {
      const p = PRODUCTS.find((prod) => prod.id === entry.id);
      if (!p) return '';
      subtotal += p.price * entry.qty;
      return `
        <div class="quick-item" style="justify-content:space-between;border-bottom:1px solid var(--border);padding:0.75rem 0;">
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <img src="${p.image}" alt="${p.name}" />
            <div>
              <div style="font-weight:600;">${p.name}</div>
              <div style="font-size:0.85rem;color:var(--text-muted);">${formatPrice(p.price)}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:0.4rem;">
            <button class="icon-btn" style="width:28px;height:28px;" type="button" data-cart-dec="${p.id}">-</button>
            <span>${entry.qty}</span>
            <button class="icon-btn" style="width:28px;height:28px;" type="button" data-cart-inc="${p.id}">+</button>
          </div>
        </div>
      `;
    })
    .join('');

  const summaryMsg = state.cart
    .map((e) => {
      const p = PRODUCTS.find((prod) => prod.id === e.id);
      return p ? `${e.qty}x ${p.name}` : '';
    })
    .filter(Boolean)
    .join(', ');

  footerEl.innerHTML = `
    <div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:0.75rem;">
      <span>Subtotal ilustrativo:</span>
      <span>${formatPrice(subtotal)}</span>
    </div>
    <a
      href="${getWhatsAppUrl(`Olá! Gostaria de consultar os seguintes itens: ${summaryMsg}.`)}"
      target="_blank"
      rel="noopener noreferrer"
      class="btn btn-primary btn-full"
    >
      Consultar lista no WhatsApp
    </a>
  `;
}

function openDrawer(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
  }
}

function closeDrawer(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
  }
}

function renderCurrentRoute() {
  const rawHash = window.location.hash || '#/';
  const [pathPart, queryPart] = rawHash.slice(1).split('?');
  const params = new URLSearchParams(queryPart || '');

  if (pathPart === '/catalogo' && params.get('categoria')) {
    state.catalogCategory = params.get('categoria');
  }

  let html = '';
  if (pathPart === '/' || pathPart === '') {
    html = renderHome();
  } else if (pathPart === '/catalogo') {
    html = renderCatalog();
  } else if (pathPart.startsWith('/produto/')) {
    const id = pathPart.replace('/produto/', '');
    html = renderProductDetail(id);
  } else if (pathPart === '/ofertas') {
    html = renderOffers();
  } else if (pathPart === '/sobre') {
    html = renderAbout();
  } else if (pathPart === '/contato') {
    html = renderContact();
  } else {
    html = renderHome();
  }

  appRoot.innerHTML = html;
  window.scrollTo({ top: 0, behavior: 'instant' });

  document.querySelectorAll('.main-nav a').forEach((link) => {
    const route = link.getAttribute('data-route');
    link.classList.toggle('is-active', route === pathPart);
  });

  bindViewEvents();
}

function bindViewEvents() {
  document.querySelectorAll('[data-fav-id]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      toggleFavorite(btn.getAttribute('data-fav-id'));
    });
  });

  document.querySelectorAll('[data-add-cart]').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(btn.getAttribute('data-add-cart')));
  });

  document.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.catalogCategory = btn.getAttribute('data-cat');
      renderCurrentRoute();
    });
  });

  const searchInput = document.getElementById('catalog-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.catalogSearch = e.target.value;
      const grid = document.getElementById('catalog-grid');
      if (grid) {
        const filtered = getFilteredProducts();
        grid.innerHTML = filtered.length
          ? filtered.map(renderProductCard).join('')
          : '<p class="section-subtitle">Nenhum produto encontrado.</p>';
        bindViewEvents();
      }
    });
  }

  const sortSelect = document.getElementById('catalog-sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      state.catalogSort = e.target.value;
      renderCurrentRoute();
    });
  }

  document.querySelectorAll('[data-thumb-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mainImg = document.getElementById('detail-main-img');
      if (mainImg) mainImg.src = btn.getAttribute('data-thumb-src');
      document.querySelectorAll('.detail-thumb').forEach((t) => t.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  const demoForm = document.getElementById('demo-contact-form');
  if (demoForm) {
    demoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fb = document.getElementById('demo-form-feedback');
      if (fb) fb.hidden = false;
      demoForm.reset();
    });
  }
}

function initIntro() {
  const overlay = document.getElementById('intro-overlay');
  const skipBtn = document.getElementById('skip-intro-btn');
  if (!overlay) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (sessionStorage.getItem(INTRO_KEY) || prefersReduced) {
    overlay.classList.add('is-hidden');
    return;
  }

  const hideIntro = () => {
    overlay.classList.add('is-hidden');
    sessionStorage.setItem(INTRO_KEY, '1');
  };

  if (skipBtn) skipBtn.addEventListener('click', hideIntro);
  setTimeout(hideIntro, 3400);
}

function initGlobalEvents() {
  window.addEventListener('hashchange', renderCurrentRoute);
  window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 20);
  });

  document.getElementById('mobile-menu-btn')?.addEventListener('click', () => openDrawer('mobile-drawer'));
  document.querySelectorAll('[data-close-drawer]').forEach((el) =>
    el.addEventListener('click', () => closeDrawer('mobile-drawer'))
  );

  document.getElementById('open-favorites-btn')?.addEventListener('click', () => {
    renderFavoritesDrawer();
    openDrawer('favorites-drawer');
  });
  document.querySelectorAll('[data-close-favorites]').forEach((el) =>
    el.addEventListener('click', () => closeDrawer('favorites-drawer'))
  );

  document.getElementById('open-cart-btn')?.addEventListener('click', () => {
    renderCartDrawer();
    openDrawer('cart-drawer');
  });
  document.querySelectorAll('[data-close-cart]').forEach((el) =>
    el.addEventListener('click', () => closeDrawer('cart-drawer'))
  );

  document.getElementById('header-search-btn')?.addEventListener('click', () => {
    openDrawer('search-modal');
    document.getElementById('quick-search-input')?.focus();
  });
  document.querySelectorAll('[data-close-search]').forEach((el) =>
    el.addEventListener('click', () => closeDrawer('search-modal'))
  );

  const quickInput = document.getElementById('quick-search-input');
  const quickResults = document.getElementById('quick-search-results');
  quickInput?.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (!q) {
      quickResults.innerHTML = '';
      return;
    }
    const matches = PRODUCTS.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 6);
    quickResults.innerHTML = matches.length
      ? matches
          .map(
            (p) => `
          <a href="#/produto/${p.id}" class="quick-item" data-close-search>
            <img src="${p.image}" alt="${p.name}" />
            <div>
              <div style="font-weight:600;">${p.name}</div>
              <div style="font-size:0.82rem;color:var(--text-muted);">${p.categoryName} • ${formatPrice(p.price)}</div>
            </div>
          </a>
        `
          )
          .join('')
      : '<p class="section-subtitle">Nenhum produto encontrado.</p>';
    quickResults.querySelectorAll('[data-close-search]').forEach((el) =>
      el.addEventListener('click', () => closeDrawer('search-modal'))
    );
  });

  document.getElementById('quick-search-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    state.catalogSearch = quickInput.value;
    closeDrawer('search-modal');
    window.location.hash = '#/catalogo';
  });

  document.body.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-cart-inc]');
    const dec = e.target.closest('[data-cart-dec]');
    if (inc) updateCartQty(inc.getAttribute('data-cart-inc'), 1);
    if (dec) updateCartQty(dec.getAttribute('data-cart-dec'), -1);
  });
}

initIntro();
renderFooter();
updateBadges();
initGlobalEvents();
renderCurrentRoute();
