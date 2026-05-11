'use strict';

/**
 * ════════════════════════════════════════════════
 *  AIDEN — EAT TOGETHER  |  OOP Architecture
 *  Cafe Landing Page — Ponorogo
 * ════════════════════════════════════════════════
 */

/* ── Utils ──────────────────────────────────────── */
class Utils {
  static qs(sel, root = document)  { return root.querySelector(sel); }
  static qsa(sel, root = document) { return [...root.querySelectorAll(sel)]; }
  static el(tag, cls = '', html = '') {
    const e = document.createElement(tag);
    if (cls)  e.className = cls;
    if (html) e.innerHTML = html;
    return e;
  }
  static delay(i) { return `${i * 0.11}s`; }
}

/* ── Models ─────────────────────────────────────── */
class MenuItem {
  constructor({ name, description, price, image, badge, badgeType, category, tags }) {
    this.name        = name;
    this.description = description;
    this.price       = price;
    this.image       = image;
    this.badge       = badge;
    this.badgeType   = badgeType;
    this.category    = category; // 'drinks' | 'food'
    this.tags        = tags || [];
  }
}

class GalleryItem {
  constructor({ src, alt, caption, tall = false }) {
    this.src     = src;
    this.alt     = alt;
    this.caption = caption;
    this.tall    = tall;
  }
}

class WhyItem {
  constructor({ icon, title, description }) {
    this.icon        = icon;
    this.title       = title;
    this.description = description;
  }
}

/* ── Database ───────────────────────────────────── */
class Database {

  static getMenuItems() {
    return [
      /* ── DRINKS ── */
      new MenuItem({
        name:        'Coffee Latte',
        description: 'Perpaduan espresso premium dengan susu segar yang dikukus sempurna. Disajikan dengan lapisan coklat lembut di atas — segar dan kaya rasa.',
        price:       'Rp 28.000',
        image:       'images/coffe_latte.jpg',
        badge:       'Best Seller',
        badgeType:   'badge-sig',
        category:    'drinks',
        tags:        ['Iced', 'Creamy', 'Signature'],
      }),
      new MenuItem({
        name:        'Kopi Suren',
        description: 'Kopi susu segar khas Aiden — espresso kuat berpadu dengan susu murni, disajikan dingin dengan es batu yang membuatnya semakin nikmat.',
        price:       'Rp 22.000',
        image:       'images/kopsuren.jpg',
        badge:       'Lokal Favorit',
        badgeType:   'badge-hot',
        category:    'drinks',
        tags:        ['Iced', 'Local', 'Strong'],
      }),
      new MenuItem({
        name:        'Espresso',
        description: 'Shot espresso murni dari biji kopi pilihan — pekat, beraroma, dan memberi energi sempurna untuk memulai hari Anda dengan penuh semangat.',
        price:       'Rp 18.000',
        image:       'images/esspreso.jpg',
        badge:       'Pure Coffee',
        badgeType:   'badge-hot',
        category:    'drinks',
        tags:        ['Hot', 'Strong', 'Classic'],
      }),
      new MenuItem({
        name:        'Matcha Latte',
        description: 'Matcha Jepang grade premium dicampur susu oat yang lembut dan biji selasih segar. Menyegarkan, sehat, dan memanjakan mata dengan warna hijaunya.',
        price:       'Rp 30.000',
        image:       'images/matcha.jpg',
        badge:       'Non-Coffee',
        badgeType:   'badge-cold',
        category:    'drinks',
        tags:        ['Iced', 'Healthy', 'Matcha'],
      }),
      /* ── FOOD ── */
      new MenuItem({
        name:        'Almond Croissant',
        description: 'Croissant berlapis almond panggang dengan drizzle coklat gelap dan taburan gula halus. Renyah di luar, lembut di dalam — pasangan sempurna kopi Anda.',
        price:       'Rp 25.000',
        image:       'images/croissant.jpg',
        badge:       'Pastry',
        badgeType:   'badge-food',
        category:    'food',
        tags:        ['Baked', 'Sweet', 'Almond'],
      }),
      new MenuItem({
        name:        'Crispy Chicken Rice Bowl',
        description: 'Potongan ayam crispy panko di atas nasi putih hangat, dilengkapi wortel acar segar, daun bawang, wijen, dan saus teriyaki homemade yang kaya rasa.',
        price:       'Rp 38.000',
        image:       'images/rice_bowl.jpg',
        badge:       'Main Course',
        badgeType:   'badge-food',
        category:    'food',
        tags:        ['Hearty', 'Savory', 'Rice'],
      }),
    ];
  }

  static getGalleryItems() {
    return [
      new GalleryItem({ src: 'images/esspreso.jpg',   alt: 'Espresso Aiden',        caption: 'Espresso Premium',          tall: false }),
      new GalleryItem({ src: 'images/kopsuren.jpg',   alt: 'Kopi Suren Aiden',      caption: 'Kopi Suren Signature',      tall: true  }),
      new GalleryItem({ src: 'images/matcha.jpg',     alt: 'Matcha Latte',          caption: 'Matcha Latte',              tall: false }),
      new GalleryItem({ src: 'images/croissant.jpg',  alt: 'Almond Croissant',      caption: 'Almond Croissant',          tall: false }),
      new GalleryItem({ src: 'images/coffe_latte.jpg',alt: 'Coffee Latte',          caption: 'Coffee Latte',              tall: true  }),
      new GalleryItem({ src: 'images/rice_bowl.jpg',  alt: 'Crispy Chicken Bowl',   caption: 'Crispy Chicken Rice Bowl',  tall: false }),
    ];
  }

  static getWhyItems() {
    return [
      new WhyItem({ icon: '☕', title: 'Kopi Pilihan',       description: 'Biji kopi single origin yang dipilih dengan teliti, diseduh oleh barista berpengalaman untuk cita rasa terbaik.' }),
      new WhyItem({ icon: '🍽️', title: 'Masak Fresh',       description: 'Semua makanan dibuat fresh setiap hari dari bahan-bahan berkualitas tanpa pengawet dan MSG berlebihan.' }),
      new WhyItem({ icon: '🛋️', title: 'Suasana Cozy',      description: 'Interior hangat dengan pencahayaan lembut yang membuat kamu betah berlama-lama bersama siapapun.' }),
      new WhyItem({ icon: '💰', title: 'Harga Bersahabat',  description: 'Kualitas premium dengan harga yang terjangkau — karena momen berkualitas seharusnya bisa dinikmati semua orang.' }),
      new WhyItem({ icon: '📶', title: 'WiFi Kencang',      description: 'Koneksi internet cepat dan stabil untuk work from cafe, meeting online, atau sekedar scrolling santai.' }),
      new WhyItem({ icon: '🎉', title: 'Private Event',     description: 'Tersedia area khusus untuk birthday party, arisan, gathering kantor, atau acara spesial lainnya.' }),
    ];
  }
}

/* ── Renderers ──────────────────────────────────── */
class MenuRenderer {
  render(item, index) {
    const card = Utils.el('div', 'menu-card');
    card.style.animationDelay = Utils.delay(index);
    card.dataset.category = item.category;

    const tagsHtml = item.tags.map(t => `<span class="menu-tag">${t}</span>`).join('');

    card.innerHTML = `
      <div class="menu-card-img">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <span class="menu-badge ${item.badgeType}">${item.badge}</span>
      </div>
      <div class="menu-card-body">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="menu-tag-list">${tagsHtml}</div>
        <div class="menu-card-footer">
          <span class="menu-price">${item.price}</span>
          <button class="menu-order-btn">Pesan →</button>
        </div>
      </div>`;
    return card;
  }
}

class GalleryRenderer {
  render(item, index) {
    const el = Utils.el('div', `gallery-item${item.tall ? ' tall' : ''}`);
    el.style.animationDelay = Utils.delay(index);
    el.dataset.src = item.src;
    el.innerHTML = `
      <img src="${item.src}" alt="${item.alt}" loading="lazy" />
      <div class="gallery-overlay"><span>${item.caption}</span></div>`;
    return el;
  }
}

class WhyRenderer {
  render(item, index) {
    const card = Utils.el('div', 'why-card');
    card.style.animationDelay = Utils.delay(index);
    card.innerHTML = `
      <span class="why-icon">${item.icon}</span>
      <h4>${item.title}</h4>
      <p>${item.description}</p>`;
    return card;
  }
}

/* ── MenuTabManager ─────────────────────────────── */
class MenuTabManager {
  constructor(tabContainerId, gridId, allItems, renderer) {
    this.tabs     = Utils.qsa('.tab-btn', Utils.qs(`#${tabContainerId}`));
    this.grid     = Utils.qs(`#${gridId}`);
    this.allItems = allItems;
    this.renderer = renderer;
    this.current  = 'drinks';

    this._bindTabs();
    this._render('drinks');
  }

  _bindTabs() {
    // tabs are inside #menuTabs
    Utils.qsa('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        Utils.qsa('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this._render(btn.dataset.tab);
      });
    });
  }

  _render(category) {
    this.current = category;
    this.grid.innerHTML = '';
    const filtered = this.allItems.filter(i => i.category === category);
    const frag = document.createDocumentFragment();
    filtered.forEach((item, i) => frag.appendChild(this.renderer.render(item, i)));
    this.grid.appendChild(frag);
  }
}

/* ── NavigationManager ──────────────────────────── */
class NavigationManager {
  constructor() {
    this.navbar    = Utils.qs('#navbar');
    this.hamburger = Utils.qs('#hamburger');
    this.navLinks  = Utils.qs('#navLinks');
    this.menuOpen  = false;
    this._init();
  }
  _init() {
    window.addEventListener('scroll', () => {
      this.navbar.classList.toggle('scrolled', window.scrollY > 56);
    }, { passive: true });
    this.hamburger?.addEventListener('click', () => this._toggle());
    this.navLinks?.addEventListener('click', e => {
      if (e.target.tagName === 'A') this._close();
    });
  }
  _toggle() {
    this.menuOpen = !this.menuOpen;
    this.navLinks.classList.toggle('open', this.menuOpen);
    document.body.style.overflow = this.menuOpen ? 'hidden' : '';
  }
  _close() {
    this.menuOpen = false;
    this.navLinks.classList.remove('open');
    document.body.style.overflow = '';
  }
}

/* ── RevealManager ──────────────────────────────── */
class RevealManager {
  constructor() {
    this._observe();
  }
  _observe() {
    const els = Utils.qsa('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(e => e.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    els.forEach(e => io.observe(e));
  }
}

/* ── LightboxManager ────────────────────────────── */
class LightboxManager {
  constructor() {
    this.lb  = Utils.qs('#lightbox');
    this.img = Utils.qs('#lightboxImg');
    this._bindClose();
  }
  _bindClose() {
    Utils.qs('#lightboxClose').addEventListener('click', () => this.close());
    this.lb.addEventListener('click', e => { if (e.target === this.lb) this.close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') this.close(); });
  }
  open(src, alt = '') {
    this.img.src = src;
    this.img.alt = alt;
    this.lb.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  close() {
    this.lb.classList.remove('active');
    document.body.style.overflow = '';
  }
  bind(items) {
    items.forEach(el => {
      el.addEventListener('click', () => {
        this.open(el.dataset.src, el.querySelector('img')?.alt || '');
      });
    });
  }
}

/* ── FormManager ────────────────────────────────── */
class FormManager {
  constructor(formId) {
    this.form = Utils.qs(`#${formId}`);
    if (this.form) this.form.addEventListener('submit', e => { e.preventDefault(); this._submit(); });
  }
  _submit() {
    const btn  = this.form.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.textContent    = '✓ Reservasi Terkirim!';
    btn.style.background = '#5a7a3a';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent    = orig;
      btn.style.background = '';
      btn.disabled = false;
      this.form.reset();
    }, 3500);
  }
}

/* ── SmoothScrollManager ────────────────────────── */
class SmoothScrollManager {
  constructor() {
    Utils.qsa('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const target = Utils.qs(a.getAttribute('href'));
        if (target) {
          e.preventDefault();
          window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
        }
      });
    });
  }
}

/* ── Main App ───────────────────────────────────── */
class AidenApp {
  constructor() {
    this._boot();
  }

  _boot() {
    // Managers
    this.nav      = new NavigationManager();
    this.reveal   = new RevealManager();
    this.form     = new FormManager('reservationForm');
    this.scroll   = new SmoothScrollManager();

    // Renderers
    const menuRenderer    = new MenuRenderer();
    const galleryRenderer = new GalleryRenderer();
    const whyRenderer     = new WhyRenderer();

    // Menu with tabs
    this.menuTabs = new MenuTabManager(
      'menuTabs',
      'menuGrid',
      Database.getMenuItems(),
      menuRenderer
    );

    // Gallery
    this._renderList('galleryGrid', Database.getGalleryItems(), (item, i) => galleryRenderer.render(item, i));

    // Why Us
    this._renderList('whyGrid', Database.getWhyItems(), (item, i) => whyRenderer.render(item, i));

    // Lightbox
    requestAnimationFrame(() => {
      this.lightbox = new LightboxManager();
      this.lightbox.bind(Utils.qsa('.gallery-item'));
    });
  }

  _renderList(containerId, items, renderFn) {
    const container = Utils.qs(`#${containerId}`);
    if (!container) return;
    const frag = document.createDocumentFragment();
    items.forEach((item, i) => frag.appendChild(renderFn(item, i)));
    container.appendChild(frag);
  }
}

/* ── Boot ───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => { new AidenApp(); });
