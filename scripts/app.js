const app = document.getElementById('app');
const params = new URLSearchParams(window.location.search);
const categoryParam = params.get('category');
const productParam = params.get('product');

const gradients = {
  chairs: 'linear-gradient(135deg, #e0f2fe 0%, #c7d2fe 50%, #fde68a 100%)',
  'bar-chairs': 'linear-gradient(135deg, #fdf2f8 0%, #e0e7ff 45%, #c7f9cc 100%)',
  barstools: 'linear-gradient(135deg, #fff7ed 0%, #ffe4e6 40%, #e0f2fe 100%)',
  sofas: 'linear-gradient(135deg, #f3e8ff 0%, #e0f2fe 40%, #ede9fe 100%)',
  loungers: 'linear-gradient(135deg, #e0f2fe 0%, #dcfce7 50%, #f3e8ff 100%)',
  outdoor: 'linear-gradient(135deg, #d1fae5 0%, #e0f2fe 45%, #fef3c7 100%)'
};

function createCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.innerHTML = `
    <div class="swatch" style="--tone:${product.tone}"></div>
    <div class="card-body">
      <div class="eyebrow">${categories[product.category]?.name || ''}${product.variant ? ' · ' + product.variant : ''}</div>
      <h3>${product.name}</h3>
      <p class="muted small">${product.dimensions}</p>
      <p class="muted">${product.description}</p>
      <a class="chip" href="?product=${product.slug}">View details</a>
    </div>
  `;
  return card;
}

function renderBreadcrumb(trail) {
  const nav = document.createElement('nav');
  nav.className = 'breadcrumbs';
  trail.forEach((item, index) => {
    const link = document.createElement('a');
    link.textContent = item.label;
    link.href = item.href;
    nav.appendChild(link);
    if (index < trail.length - 1) {
      const divider = document.createElement('span');
      divider.textContent = '›';
      nav.appendChild(divider);
    }
  });
  return nav;
}

function renderHome() {
  const hero = document.createElement('section');
  hero.className = 'hero';
  hero.innerHTML = `
    <div>
      <p class="eyebrow">Curated Catalog</p>
      <h1>Every piece from the Lumisure furniture collection.</h1>
      <p class="muted">Browse richly detailed categories, then drill into individual product pages powered by the full catalog data.</p>
      <div class="hero-actions">
        <a class="button primary" href="?category=chairs">Explore chairs</a>
        <a class="button ghost" href="?category=barstools">See barstools</a>
      </div>
    </div>
    <div class="hero-totem">
      <div class="totem-card">136+ crafted variations</div>
      <div class="totem-card highlight">Design-first layouts</div>
      <div class="totem-card">Quick detail pages</div>
    </div>
  `;

  const categoryGrid = document.createElement('section');
  categoryGrid.className = 'section';
  categoryGrid.innerHTML = '<div class="section-head"><h2>Shop by category</h2><p class="muted">See all catalog items grouped exactly as in your catalog spreads.</p></div>';
  const grid = document.createElement('div');
  grid.className = 'category-grid';
  Object.entries(categories).forEach(([slug, meta]) => {
    const count = catalog.filter((item) => item.category === slug).length;
    const card = document.createElement('a');
    card.className = 'category-card';
    card.href = `?category=${slug}`;
    card.style.setProperty('--gradient', gradients[slug]);
    card.innerHTML = `
      <div class="category-meta">
        <p class="eyebrow">${count} products</p>
        <h3>${meta.name}</h3>
        <p class="muted small">${meta.description}</p>
      </div>
      <span class="pill">View</span>
    `;
    grid.appendChild(card);
  });
  categoryGrid.appendChild(grid);

  const highlights = document.createElement('section');
  highlights.className = 'section';
  highlights.innerHTML = '<div class="section-head"><h2>Featured picks</h2><p class="muted">A quick taste of the detail cards each product page provides.</p></div>';
  const featureGrid = document.createElement('div');
  featureGrid.className = 'product-grid';
  catalog.slice(0, 6).forEach((item) => featureGrid.appendChild(createCard(item)));
  highlights.appendChild(featureGrid);

  app.append(hero, categoryGrid, highlights);
}

function renderCategory(slug) {
  const meta = categories[slug];
  const products = catalog.filter((item) => item.category === slug);
  const hero = document.createElement('section');
  hero.className = 'hero category-hero';
  hero.style.setProperty('--gradient', gradients[slug]);
  hero.innerHTML = `
    <div>
      <p class="eyebrow">${meta?.name || 'Collection'}</p>
      <h1>${meta?.description || 'Product collection'}</h1>
      <p class="muted">${products.length} products · Tap any card to open its dedicated product detail page.</p>
      <div class="hero-actions">
        <a class="button primary" href="./">Back to home</a>
        <a class="button ghost" href="?category=${slug}#list">Jump to list</a>
      </div>
    </div>
  `;
  hero.prepend(renderBreadcrumb([
    { label: 'Home', href: './' },
    { label: meta?.name || 'Collection', href: `?category=${slug}` }
  ]));

  const section = document.createElement('section');
  section.className = 'section';
  section.id = 'list';
  section.innerHTML = `<div class="section-head"><h2>${meta?.name || 'Collection'}</h2><p class="muted">All items from your catalog.</p></div>`;
  const grid = document.createElement('div');
  grid.className = 'product-grid';
  products.forEach((item) => grid.appendChild(createCard(item)));
  section.appendChild(grid);

  app.append(hero, section);
}

function renderProduct(slug) {
  const product = catalog.find((item) => item.slug === slug);
  if (!product) {
    app.innerHTML = '<section class="section"><h1>Product not found</h1><p class="muted">Please choose another item from the catalog.</p></section>';
    return;
  }
  const meta = categories[product.category];

  const hero = document.createElement('section');
  hero.className = 'hero detail-hero';
  hero.style.setProperty('--gradient', gradients[product.category]);
  hero.innerHTML = `
    <div class="detail-card">
      <div class="detail-media" style="background:${product.tone}; background-image: radial-gradient(circle at 20% 20%, rgba(255,255,255,0.4), transparent 35%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.25), transparent 45%);"></div>
      <div class="detail-content">
        <p class="eyebrow">${meta?.name || ''}${product.variant ? ' · ' + product.variant : ''}</p>
        <h1>${product.name}</h1>
        <p class="muted">${product.description}</p>
        <div class="detail-meta">
          <div>
            <p class="eyebrow">Dimensions</p>
            <p>${product.dimensions}</p>
          </div>
          <div>
            <p class="eyebrow">Finish</p>
            <p>${product.variant || 'Standard'}</p>
          </div>
          <div>
            <p class="eyebrow">Collection</p>
            <p>${meta?.name || 'Catalog'}</p>
          </div>
        </div>
        <div class="hero-actions">
          <a class="button primary" href="?category=${product.category}">Back to ${meta?.name || 'collection'}</a>
          <a class="button ghost" href="./">Home</a>
        </div>
      </div>
    </div>
  `;

  hero.prepend(renderBreadcrumb([
    { label: 'Home', href: './' },
    { label: meta?.name || 'Collection', href: `?category=${product.category}` },
    { label: product.name, href: `?product=${product.slug}` }
  ]));

  const related = document.createElement('section');
  related.className = 'section';
  related.innerHTML = '<div class="section-head"><h2>More from this category</h2><p class="muted">Browse related pieces to curate complete sets.</p></div>';
  const grid = document.createElement('div');
  grid.className = 'product-grid';
  catalog
    .filter((item) => item.category === product.category && item.slug !== product.slug)
    .slice(0, 6)
    .forEach((item) => grid.appendChild(createCard(item)));
  related.appendChild(grid);

  app.append(hero, related);
}

function init() {
  app.innerHTML = '';
  if (productParam) {
    renderProduct(productParam);
  } else if (categoryParam) {
    renderCategory(categoryParam);
  } else {
    renderHome();
  }
}

init();
