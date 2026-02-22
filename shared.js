/* ============================================================
   KALIDAD REAL ESTATE — SHARED DATA & HELPERS
   shared.js  |  v2 — Global Search + Shareable Property URLs
   ============================================================ */

const properties = [
  { id:1, title:'Penthouse Suite — Makati CBD',       type:'condo', status:'for_sale', price:28500000, bedrooms:4, bathrooms:3, sqm:320, location:'Makati City',          image:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80', featured:true,  description:'Breathtaking panoramic views from the 42nd floor. Italian marble flooring, smart home systems, and private elevator access.',                                         year:2021, parking:2, amenities:['Infinity Pool','Concierge','Smart Home','Private Elevator','Wine Cellar','Gym'] },
  { id:2, title:'Colonial Villa — Forbes Park',        type:'house', status:'for_sale', price:85000000, bedrooms:6, bathrooms:5, sqm:750, location:'Forbes Park',           image:'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80', featured:true,  description:'Timeless colonial architecture set within lush tropical gardens. Grand reception halls, wine cellar, and infinity pool.',                                              year:1998, parking:4, amenities:['Garden','Infinity Pool','Wine Cellar','Staff Quarters','Gate House','Tennis Court'] },
  { id:3, title:'Modern Loft — BGC',                  type:'condo', status:'for_rent', price:85000,    bedrooms:2, bathrooms:2, sqm:110, location:'Bonifacio Global City', image:'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80', featured:false, description:'Industrial-chic loft with soaring ceilings, exposed concrete, and full-height windows overlooking the city.',                                                           year:2019, parking:1, amenities:['Rooftop Deck','Co-Working Lounge','Gym','Concierge','Pet Friendly'] },
  { id:4, title:'Beachfront Residence — Batangas',    type:'house', status:'for_sale', price:42000000, bedrooms:5, bathrooms:4, sqm:480, location:'Batangas',              image:'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80', featured:true,  description:'Direct beach access with 40 linear meters of pristine coastline. Vaulted ceilings, teak wood floors, and private boat dock.',                                          year:2015, parking:3, amenities:['Private Beach','Boat Dock','Infinity Pool','Outdoor Kitchen','Garden','Generator'] },
  { id:5, title:'Executive Unit — Ortigas Center',    type:'condo', status:'for_rent', price:55000,    bedrooms:1, bathrooms:1, sqm:65,  location:'Ortigas Center',        image:'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80', featured:false, description:'Sleek studio-plus unit fully furnished with premium appliances. Steps from Megamall and financial district.',                                                          year:2020, parking:1, amenities:['Fully Furnished','Gym','Pool','24/7 Security','Fiber Internet'] },
  { id:6, title:'Heritage Bungalow — Alabang',        type:'house', status:'for_sale', price:18500000, bedrooms:3, bathrooms:2, sqm:210, location:'Alabang',               image:'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80', featured:false, description:'Thoughtfully restored mid-century bungalow in a quiet cul-de-sac. Original hardwood floors and designer kitchen.',                                                       year:1975, parking:2, amenities:['Garden','Renovated Kitchen','Hardwood Floors','Storage Room','Carport'] },
  { id:7, title:'Sky Residences — Rockwell',          type:'condo', status:'for_sale', price:35000000, bedrooms:3, bathrooms:2, sqm:180, location:'Rockwell Center',       image:'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80', featured:false, description:'Sophisticated high-rise living in the most coveted address in Makati. Floor-to-ceiling glass, bespoke interiors.',                                                       year:2022, parking:2, amenities:['Sky Lounge','Lap Pool','Yoga Room','Children\'s Play Area','Meeting Rooms'] },
  { id:8, title:'Mountain Retreat — Tagaytay',        type:'house', status:'for_sale', price:22000000, bedrooms:4, bathrooms:3, sqm:350, location:'Tagaytay City',         image:'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80', featured:false, description:'Perched at 700m with sweeping views of Taal Volcano. Exposed stone walls, timber beams, and a wood-burning fireplace.',                                                year:2017, parking:2, amenities:['Volcano View','Fireplace','Garden','Outdoor Dining','Garage'] },
  { id:9, title:'Garden Flat — San Juan',             type:'condo', status:'for_rent', price:45000,    bedrooms:2, bathrooms:1, sqm:85,  location:'San Juan City',         image:'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80', featured:false, description:'Charming garden-level unit with a private patio. Quiet enclave yet minutes from Greenhills and Ortigas.',                                                             year:2018, parking:1, amenities:['Private Patio','Garden Access','Pool','Gym','Guest Parking'] },
];

const agents = [
  { id:1, name:'Isabella Reyes',   title:'Senior Property Advisor',    image:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80', speciality:'Luxury Condominiums',        sales:142, years:12, phone:'+63 917 800 1001', bio:"Isabella has spent over a decade helping Manila's most discerning buyers find their ideal residences. A graduate of UP School of Business, she combines market intelligence with a deeply personal approach to every client relationship." },
  { id:2, name:'Marco Santos',     title:'Residential Estate Specialist', image:'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80', speciality:'Landed Estates & Villas',    sales:98,  years:9,  phone:'+63 917 800 1002', bio:"Marco's expertise in landed properties and gated communities across Metro Manila and provincial estates is unrivaled. He has closed some of the most significant residential transactions in Forbes Park and Dasmarinas Village." },
  { id:3, name:'Clara Villanueva', title:'Leasing & Investment Director', image:'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80', speciality:'Rental Portfolio & ROI',    sales:215, years:15, phone:'+63 917 800 1003', bio:'With 15 years in investment property, Clara manages a portfolio of over 80 rental units and advises family offices on real estate allocation strategies. Her analytical approach consistently delivers above-market returns.' },
  { id:4, name:'Diego Lim',        title:'Coastal Property Expert',      image:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', speciality:'Beachfront & Resort Properties', sales:76, years:7, phone:'+63 917 800 1004', bio:"Diego specializes in the Philippines' most sought-after coastal addresses — from Batangas coves to Cebu beachfronts. An avid diver and surfer himself, he knows every coastal community with insider depth." },
];

/* ── SITE PAGES (for global search) ── */
const sitePages = [
  { title:'Home',        url:'index.html',      keywords:'home homepage welcome kalidad realty' },
  { title:'Properties',  url:'properties.html', keywords:'properties listings for sale for rent browse search' },
  { title:'About Us',    url:'about.html',       keywords:'about story history team values mission founded 2004' },
  { title:'Our Agents',  url:'agents.html',      keywords:'agents advisors team specialists experts' },
  { title:'Services',    url:'services.html',    keywords:'services valuation legal investment advisory leasing' },
  { title:'Contact',     url:'contact.html',     keywords:'contact reach us phone email address office hours' },
];

/* ── PRICE FORMATTER ── */
function formatPrice(price, status) {
  if (status === 'for_rent') return '₱ ' + price.toLocaleString() + '<span class="price-unit">/mo</span>';
  if (price >= 1000000)      return '₱ ' + (price / 1000000).toFixed(1) + '<span class="price-unit">M</span>';
  return '₱ ' + price.toLocaleString();
}

/* ── PROPERTY CARD HTML ── */
function propCardHTML(p, delay = 0) {
  return `
    <div class="prop-card scroll-reveal" style="transition-delay:${delay}s" onclick="openModal(${p.id})">
      <div class="prop-img-wrap">
        <img src="${p.image}" alt="${p.title}" loading="lazy">
        <span class="prop-status label ${p.status === 'for_sale' ? 'status-sale' : 'status-rent'}">
          ${p.status === 'for_sale' ? 'For Sale' : 'For Rent'}
        </span>
        ${p.featured ? '<span class="prop-featured-badge">Featured</span>' : ''}
      </div>
      <div class="prop-body">
        <p class="prop-location label body-sm">📍 ${p.location}</p>
        <h3 class="prop-title">${p.title}</h3>
        <p class="prop-desc">${p.description}</p>
        <div class="prop-meta">
          <span>🛏 ${p.bedrooms} Beds</span>
          <span>🚿 ${p.bathrooms} Baths</span>
          <span>📐 ${p.sqm.toLocaleString()} m²</span>
          <span>🚗 ${p.parking}</span>
        </div>
        <div class="prop-footer">
          <div class="prop-price">${formatPrice(p.price, p.status)}</div>
          <span class="prop-cta">View Details</span>
        </div>
      </div>
    </div>`;
}

/* ── BUILD PROPERTY GRID ── */
function buildPropertyGrid(containerId, limit = null) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const list = limit ? properties.slice(0, limit) : properties;
  el.innerHTML = list.map((p, i) => propCardHTML(p, Math.min(i * 0.07, 0.4))).join('');
  initReveal();
}

/* ============================================================
   SHAREABLE PROPERTY URLs
   • openModal(id)  → updates URL to ?id=XX  (no page reload)
   • closeModal(id) → removes ?id= from URL
   • On DOMContentLoaded → if ?id= exists, auto-opens that modal
   ============================================================ */

function openModal(id) {
  const prop = properties.find(p => p.id === id);
  if (!prop) return;

  document.getElementById('modal-' + id).classList.add('active');
  document.body.style.overflow = 'hidden';

  // Update URL without reload — shareable deep link
  const url = new URL(window.location.href);
  url.searchParams.set('id', id);
  history.pushState({ modalId: id }, prop.title + ' | KALIDAD', url.toString());

  // Update page title so shared link previews show property name
  document.title = prop.title + ' | KALIDAD Real Estate';
}

function closeModal(id) {
  if (id) {
    document.getElementById('modal-' + id).classList.remove('active');
  } else {
    document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
  }
  document.body.style.overflow = '';

  // Remove ?id= from URL when modal is closed
  const url = new URL(window.location.href);
  url.searchParams.delete('id');
  history.pushState({}, document.title, url.toString());
  document.title = document.querySelector('title')?.dataset.original || document.title;
}

/* ── BUILD MODALS ── */
function buildModals() {
  const container = document.getElementById('modalsContainer');
  if (!container) return;
  container.innerHTML = properties.map(p => {
    const shareUrl = window.location.origin + window.location.pathname.replace(/[^/]*$/, '') + 'properties.html?id=' + p.id;
    return `
    <div class="modal-overlay" id="modal-${p.id}">
      <div class="modal-box">
        <button class="modal-close-btn" onclick="closeModal(${p.id})">✕</button>
        <img class="modal-img" src="${p.image}" alt="${p.title}">
        <div class="modal-body">
          <span class="modal-location label">${p.location}</span>
          <h2 class="modal-title">${p.title}</h2>
          <div class="modal-price">${formatPrice(p.price, p.status)}</div>
          <div class="modal-meta-row">
            <div class="modal-meta-item">🛏 <strong>${p.bedrooms}</strong> Beds</div>
            <div class="modal-meta-item">🚿 <strong>${p.bathrooms}</strong> Baths</div>
            <div class="modal-meta-item">📐 <strong>${p.sqm.toLocaleString()} m²</strong></div>
            <div class="modal-meta-item">🚗 <strong>${p.parking}</strong> Parking</div>
            <div class="modal-meta-item">🏗 Built <strong>${p.year}</strong></div>
          </div>
          <p class="modal-desc">${p.description}</p>
          <div class="modal-amenities">
            ${p.amenities.map(a => `<span class="amenity-tag">✓ ${a}</span>`).join('')}
          </div>

          <!-- ── SHARE ROW ── -->
          <div class="modal-share-row">
            <span class="modal-share-label">🔗 Share this property:</span>
            <div class="modal-share-link-wrap">
              <input class="modal-share-input" id="share-input-${p.id}" value="${shareUrl}" readonly>
              <button class="modal-share-copy-btn" onclick="copyShareLink(${p.id})">Copy</button>
            </div>
            <span class="modal-share-copied" id="share-copied-${p.id}">✓ Copied!</span>
          </div>

          <div class="modal-actions">
            <a href="contact.html?property=${encodeURIComponent(p.title)}" class="btn-primary">Inquire →</a>
            <button class="btn-outline" onclick="closeModal(${p.id})">Close</button>
          </div>
        </div>
      </div>
    </div>`;
  }).join('');

  document.querySelectorAll('.modal-overlay').forEach(o => {
    o.addEventListener('click', e => { if (e.target === o) closeModal(); });
  });
}

function copyShareLink(id) {
  const input = document.getElementById('share-input-' + id);
  navigator.clipboard.writeText(input.value).then(() => {
    const notice = document.getElementById('share-copied-' + id);
    notice.style.display = 'inline';
    setTimeout(() => notice.style.display = 'none', 2500);
  }).catch(() => {
    input.select();
    document.execCommand('copy');
  });
}

/* ── AUTO-OPEN MODAL FROM URL on Page Load ── */
function handleDeepLink() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  if (id && properties.find(p => p.id === id)) {
    // Ensure modals are built first
    if (!document.getElementById('modal-' + id)) buildModals();
    setTimeout(() => openModal(id), 300);
  }
}

/* ── BROWSER BACK/FORWARD → close/re-open modal ── */
window.addEventListener('popstate', (e) => {
  document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
  document.body.style.overflow = '';
  if (e.state && e.state.modalId) {
    openModal(e.state.modalId);
  }
});

/* ============================================================
   GLOBAL SITE SEARCH
   Searches: properties (title, location, description, amenities)
             agents (name, title, speciality, bio)
             pages  (title, keywords)
   ============================================================ */

function globalSearch(query) {
  const q = query.trim().toLowerCase();
  if (!q) return { properties: [], agents: [], pages: [] };

  const matchedProps = properties.filter(p =>
    [p.title, p.location, p.description, p.type, p.status, ...p.amenities]
      .some(v => v.toLowerCase().includes(q))
  );

  const matchedAgents = agents.filter(a =>
    [a.name, a.title, a.speciality, a.bio]
      .some(v => v.toLowerCase().includes(q))
  );

  const matchedPages = sitePages.filter(pg =>
    (pg.title + ' ' + pg.keywords).toLowerCase().includes(q)
  );

  return { properties: matchedProps, agents: matchedAgents, pages: matchedPages };
}

/* ── INJECT GLOBAL SEARCH UI INTO NAV ── */
function injectGlobalSearch() {
  const nav = document.getElementById('mainNav');
  if (!nav) return;

  // Inject search toggle button into nav
  const searchToggle = document.createElement('button');
  searchToggle.className = 'global-search-toggle';
  searchToggle.setAttribute('aria-label', 'Search site');
  searchToggle.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`;
  searchToggle.onclick = toggleGlobalSearch;

  const navLinks = nav.querySelector('.nav-links');
  if (navLinks) nav.insertBefore(searchToggle, navLinks);

  // Inject overlay
  const overlay = document.createElement('div');
  overlay.id = 'globalSearchOverlay';
  overlay.innerHTML = `
    <div class="gs-panel">
      <div class="gs-header">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input type="text" id="globalSearchInput" placeholder="Search properties, agents, pages…" autocomplete="off" autofocus>
        <button class="gs-close" onclick="toggleGlobalSearch()">✕</button>
      </div>
      <div class="gs-results" id="gsResults">
        <p class="gs-hint">Type to search across all properties, agents, and pages.</p>
      </div>
    </div>`;
  overlay.addEventListener('click', e => { if (e.target === overlay) toggleGlobalSearch(); });
  document.body.appendChild(overlay);

  // Live search
  document.getElementById('globalSearchInput').addEventListener('input', e => {
    renderGlobalResults(e.target.value);
  });

  // Keyboard shortcut: / to open
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      openGlobalSearch();
    }
    if (e.key === 'Escape') closeGlobalSearch();
  });
}

function openGlobalSearch() {
  const overlay = document.getElementById('globalSearchOverlay');
  if (!overlay) return;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('globalSearchInput')?.focus(), 80);
}

function closeGlobalSearch() {
  const overlay = document.getElementById('globalSearchOverlay');
  if (!overlay) return;
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

function toggleGlobalSearch() {
  const overlay = document.getElementById('globalSearchOverlay');
  if (!overlay) return;
  overlay.classList.contains('active') ? closeGlobalSearch() : openGlobalSearch();
}

function renderGlobalResults(query) {
  const resultsEl = document.getElementById('gsResults');
  if (!query.trim()) {
    resultsEl.innerHTML = '<p class="gs-hint">Type to search across all properties, agents, and pages.</p>';
    return;
  }

  const { properties: props, agents: ags, pages } = globalSearch(query);
  const total = props.length + ags.length + pages.length;

  if (total === 0) {
    resultsEl.innerHTML = `<p class="gs-empty">No results for "<strong>${escapeHtml(query)}</strong>". Try a different term.</p>`;
    return;
  }

  let html = '';

  if (props.length) {
    html += `<div class="gs-section-label">Properties (${props.length})</div>`;
    html += props.map(p => `
      <div class="gs-result-item" onclick="closeGlobalSearch(); openModal(${p.id})">
        <img class="gs-thumb" src="${p.image}" alt="${p.title}">
        <div class="gs-result-body">
          <div class="gs-result-title">${highlight(p.title, query)}</div>
          <div class="gs-result-meta">📍 ${p.location} · ${p.status === 'for_sale' ? 'For Sale' : 'For Rent'}</div>
        </div>
        <div class="gs-result-price">${p.status === 'for_rent' ? '₱' + p.price.toLocaleString() + '/mo' : '₱' + (p.price/1000000).toFixed(1) + 'M'}</div>
      </div>`).join('');
  }

  if (ags.length) {
    html += `<div class="gs-section-label">Agents (${ags.length})</div>`;
    html += ags.map(a => `
      <a class="gs-result-item" href="agents.html" onclick="closeGlobalSearch()">
        <img class="gs-thumb gs-thumb--round" src="${a.image}" alt="${a.name}">
        <div class="gs-result-body">
          <div class="gs-result-title">${highlight(a.name, query)}</div>
          <div class="gs-result-meta">${a.title} · ${a.speciality}</div>
        </div>
        <div class="gs-result-arrow">→</div>
      </a>`).join('');
  }

  if (pages.length) {
    html += `<div class="gs-section-label">Pages (${pages.length})</div>`;
    html += pages.map(pg => `
      <a class="gs-result-item" href="${pg.url}" onclick="closeGlobalSearch()">
        <div class="gs-page-icon">🗂</div>
        <div class="gs-result-body">
          <div class="gs-result-title">${highlight(pg.title, query)}</div>
          <div class="gs-result-meta">${pg.url}</div>
        </div>
        <div class="gs-result-arrow">→</div>
      </a>`).join('');
  }

  resultsEl.innerHTML = html;
}

function highlight(text, query) {
  if (!query) return escapeHtml(text);
  const escaped = escapeHtml(text);
  const escapedQ = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return escaped.replace(new RegExp(`(${escapedQ})`, 'gi'), '<mark class="gs-highlight">$1</mark>');
}

function escapeHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* ── INJECT GLOBAL SEARCH STYLES ── */
function injectSearchStyles() {
  const style = document.createElement('style');
  style.textContent = `
    /* ── Search Toggle Button in Nav ── */
    .global-search-toggle {
      background: none;
      border: 1px solid rgba(180,150,80,0.4);
      border-radius: 6px;
      color: inherit;
      cursor: pointer;
      padding: 6px 10px;
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.78rem;
      letter-spacing: 0.05em;
      transition: background 0.2s, border-color 0.2s;
      margin-right: 80em;
      
    }
    .global-search-toggle::after {
      content: '/';
      font-size: 0.65rem;
      color: #b49650;
      border: 1px solid rgba(180,150,80,0.45);
      border-radius: 3px;
      padding: 1px 5px;
      font-family: monospace;
    }
    .global-search-toggle:hover {
      background: rgba(180,150,80,0.08);
      border-color: #b49650;
    }

    /* ── Overlay ── */
    #globalSearchOverlay {
      position: fixed;
      inset: 0;
      background: rgba(15,12,8,0.72);
      backdrop-filter: blur(6px);
      z-index: 9999;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      padding-top: clamp(60px, 10vh, 120px);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.22s ease;
    }
    #globalSearchOverlay.active {
      opacity: 1;
      pointer-events: all;
    }

    /* ── Panel ── */
    .gs-panel {
      background: #faf7f2;
      border-radius: 16px;
      width: min(660px, 94vw);
      max-height: 72vh;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      box-shadow: 0 32px 80px rgba(0,0,0,0.35), 0 0 0 1px rgba(180,150,80,0.2);
      transform: translateY(-12px);
      transition: transform 0.22s ease;
    }
    #globalSearchOverlay.active .gs-panel {
      transform: translateY(0);
    }

    /* ── Search Input Header ── */
    .gs-header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 18px 20px;
      border-bottom: 1px solid rgba(180,150,80,0.18);
      background: #fff;
    }
    .gs-header svg { color: #b49650; flex-shrink: 0; }
    #globalSearchInput {
      flex: 1;
      border: none;
      outline: none;
      font-size: 1.05rem;
      font-family: inherit;
      background: transparent;
      color: #1a1713;
    }
    #globalSearchInput::placeholder { color: #aaa; }
    .gs-close {
      background: none;
      border: none;
      font-size: 1rem;
      color: #888;
      cursor: pointer;
      padding: 4px 8px;
      border-radius: 6px;
      transition: background 0.15s;
    }
    .gs-close:hover { background: #f0ebe3; color: #333; }

    /* ── Results Area ── */
    .gs-results {
      overflow-y: auto;
      flex: 1;
      padding: 12px 8px;
    }
    .gs-hint, .gs-empty {
      text-align: center;
      padding: 2.5rem 1rem;
      color: #888;
      font-size: 0.9rem;
    }
    .gs-empty strong { color: #333; }

    .gs-section-label {
      font-size: 0.67rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #b49650;
      padding: 10px 14px 4px;
      font-weight: 600;
    }

    /* ── Result Row ── */
    .gs-result-item {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 10px 14px;
      border-radius: 10px;
      cursor: pointer;
      text-decoration: none;
      color: inherit;
      transition: background 0.15s;
      margin-bottom: 2px;
    }
    .gs-result-item:hover { background: rgba(180,150,80,0.09); }

    .gs-thumb {
      width: 52px;
      height: 40px;
      object-fit: cover;
      border-radius: 7px;
      flex-shrink: 0;
    }
    .gs-thumb--round { border-radius: 50%; width: 42px; height: 42px; }

    .gs-page-icon {
      width: 42px;
      height: 42px;
      border-radius: 10px;
      background: rgba(180,150,80,0.12);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.2rem;
      flex-shrink: 0;
    }

    .gs-result-body { flex: 1; min-width: 0; }
    .gs-result-title {
      font-size: 0.9rem;
      font-weight: 600;
      color: #1a1713;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .gs-result-meta {
      font-size: 0.75rem;
      color: #888;
      margin-top: 2px;
    }
    .gs-result-price {
      font-size: 0.82rem;
      font-weight: 700;
      color: #b49650;
      white-space: nowrap;
    }
    .gs-result-arrow { color: #b49650; font-size: 0.9rem; }

    mark.gs-highlight {
      background: rgba(180,150,80,0.25);
      color: inherit;
      border-radius: 2px;
      padding: 0 1px;
    }

    /* ── Share Row in Modal ── */
    .modal-share-row {
      margin: 1rem 0 0.5rem;
      padding: 0.9rem 1rem;
      background: rgba(180,150,80,0.07);
      border: 1px solid rgba(180,150,80,0.2);
      border-radius: 10px;
    }
    .modal-share-label {
      font-size: 0.78rem;
      font-weight: 600;
      color: #8a6a1e;
      display: block;
      margin-bottom: 0.5rem;
      letter-spacing: 0.02em;
    }
    .modal-share-link-wrap {
      display: flex;
      gap: 8px;
    }
    .modal-share-input {
      flex: 1;
      font-size: 0.76rem;
      padding: 6px 10px;
      border: 1px solid rgba(180,150,80,0.3);
      border-radius: 6px;
      background: #fff;
      color: #555;
      font-family: monospace;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      cursor: pointer;
    }
    .modal-share-copy-btn {
      padding: 6px 14px;
      background: #b49650;
      color: #fff;
      border: none;
      border-radius: 6px;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.2s;
    }
    .modal-share-copy-btn:hover { background: #9a7e3a; }
    .modal-share-copied {
      display: none;
      font-size: 0.75rem;
      color: #2e7d32;
      margin-top: 5px;
      font-weight: 600;
    }
  `;
  document.head.appendChild(style);
}

/* ── SCROLL REVEAL ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 70);
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });

function initReveal() {
  document.querySelectorAll('.scroll-reveal').forEach(el => {
    if (!el.classList.contains('visible')) revealObserver.observe(el);
  });
}

/* ── NAV SHADOW ── */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (nav) nav.style.boxShadow = window.scrollY > 60 ? '0 2px 20px rgba(0,0,0,0.08)' : 'none';
});

/* ── HAMBURGER ── */
document.addEventListener('DOMContentLoaded', () => {
  const ham = document.getElementById('hamburger');
  const nav = document.getElementById('navLinks');
  if (ham) ham.addEventListener('click', () => nav.classList.toggle('open'));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeModal(); closeGlobalSearch(); }
  });

  // Store original page title for restoration
  const titleEl = document.querySelector('title');
  if (titleEl) titleEl.dataset.original = titleEl.textContent;

  // Inject search UI & styles
  injectSearchStyles();
  injectGlobalSearch();

  // Auto-open property from shared URL (?id=X)
  handleDeepLink();

  initReveal();
});
