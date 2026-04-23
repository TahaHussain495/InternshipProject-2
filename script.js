/* ═══════════════════════════════════════
   DREAMHOMES — script.js
   All interactivity for the real estate site
═══════════════════════════════════════ */

'use strict';

// ── Property Data ──────────────────────────────────────────────
const properties = [
  {
    id: 1,
    title: 'Luxury Villa in Malibu',
    price: 4200000,
    priceLabel: '$4,200,000',
    location: 'Malibu, California',
    locationKey: 'california',
    type: 'villa',
    beds: 5, baths: 4, sqft: 5200,
    desc: 'Breathtaking oceanfront villa with panoramic Pacific views, infinity pool, and designer interiors.',
    fullDesc: 'Nestled along the iconic Malibu coastline, this breathtaking oceanfront villa offers panoramic Pacific Ocean views from every room. Features include a chef\'s kitchen, home theater, infinity pool, and a private beach access. Designed by award-winning architect Thomas Healy, the interiors blend natural stone and warm woods for a resort-like atmosphere.',
    img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=75',
    featured: true,
    badge: 'For Sale',
  },
  {
    id: 2,
    title: 'Modern Penthouse in Manhattan',
    price: 3800000,
    priceLabel: '$3,800,000',
    location: 'New York, New York',
    locationKey: 'new york',
    type: 'apartment',
    beds: 3, baths: 3, sqft: 3100,
    desc: 'Full-floor penthouse with wraparound terraces and stunning skyline views over Central Park.',
    fullDesc: 'This exceptional full-floor penthouse occupies the crown of a prestigious Upper West Side tower. Wraparound terraces offer unobstructed views of Central Park and the Manhattan skyline. Interiors feature 11-foot ceilings, herringbone oak floors, and a custom Molteni kitchen. Private elevator entry and 24-hour concierge.',
    img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=75',
    featured: true,
    badge: 'Featured',
  },
  {
    id: 3,
    title: 'Colonial Estate in Greenwich',
    price: 2100000,
    priceLabel: '$2,100,000',
    location: 'Greenwich, Connecticut',
    locationKey: 'new york',
    type: 'house',
    beds: 6, baths: 5, sqft: 7400,
    desc: 'Classic New England estate on 3 acres with guest house, tennis court, and heated pool.',
    fullDesc: 'An extraordinary Colonial estate set on 3 manicured acres in the heart of backcountry Greenwich. The property includes a 6-bedroom main house, a fully equipped guest cottage, professional-grade tennis court, and a 50-foot heated pool. Recent renovations preserved period details while adding smart-home technology throughout.',
    img: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=75',
    featured: false,
    badge: 'For Sale',
  },
  {
    id: 4,
    title: 'Waterfront Condo in Miami',
    price: 890000,
    priceLabel: '$890,000',
    location: 'Brickell, Miami',
    locationKey: 'miami',
    type: 'condo',
    beds: 2, baths: 2, sqft: 1650,
    desc: 'Sun-drenched waterfront condo with direct Biscayne Bay views and world-class amenities.',
    fullDesc: 'Perfectly positioned in Miami\'s most vibrant district, this sun-drenched corner condo offers direct Biscayne Bay views and floor-to-ceiling glass. The building features a rooftop infinity pool, spa, private marina slips, and a residents-only sky lounge. Minutes from the financial district and top dining.',
    img: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=75',
    featured: true,
    badge: 'New Listing',
  },
  {
    id: 5,
    title: 'Modern Farmhouse in Austin',
    price: 1350000,
    priceLabel: '$1,350,000',
    location: 'Austin, Texas',
    locationKey: 'texas',
    type: 'house',
    beds: 4, baths: 3, sqft: 3800,
    desc: 'Stunning modern farmhouse on a half-acre lot with outdoor kitchen, barn doors, and shiplap details.',
    fullDesc: 'A seamless blend of rustic character and contemporary design, this modern farmhouse sits on a premium half-acre lot in the sought-after Tarrytown neighborhood. Open-plan living spaces, a chef\'s kitchen with Calacatta marble, an outdoor kitchen with pizza oven, and a sparkling pool make this the ultimate entertainer\'s home.',
    img: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&q=75',
    featured: false,
    badge: 'For Sale',
  },
  {
    id: 6,
    title: 'Mountain Retreat in Aspen',
    price: 5800000,
    priceLabel: '$5,800,000',
    location: 'Aspen, Colorado',
    locationKey: 'colorado',
    type: 'villa',
    beds: 5, baths: 6, sqft: 6100,
    desc: 'Ski-in/ski-out chalet with stone fireplaces, wine cellar, and sweeping Rocky Mountain vistas.',
    fullDesc: 'An extraordinary ski-in/ski-out mountain retreat offering direct access to Aspen Mountain. This hand-crafted chalet features four wood-burning fireplaces, a 1,500-bottle wine cellar, home theater, outdoor hot tub, and a heated snowmelt driveway. Floor-to-ceiling windows frame breathtaking Rocky Mountain panoramas.',
    img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=75',
    featured: true,
    badge: 'Exclusive',
  },
  {
    id: 7,
    title: 'Historic Brownstone in Brooklyn',
    price: 2450000,
    priceLabel: '$2,450,000',
    location: 'Brooklyn, New York',
    locationKey: 'new york',
    type: 'house',
    beds: 4, baths: 3, sqft: 3200,
    desc: 'Beautifully restored 1890s brownstone with original details, private garden, and rooftop deck.',
    fullDesc: 'A rare gem in the Park Slope Historic District, this masterfully restored brownstone preserves its 1890s character while delivering every modern luxury. Original pocket doors, crown moldings, and Carrara marble fireplaces coexist with a completely renovated kitchen, Lutron lighting system, and a tranquil private garden.',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75',
    featured: false,
    badge: 'For Sale',
  },
  {
    id: 8,
    title: 'Contemporary Apartment in LA',
    price: 1800000,
    priceLabel: '$1,800,000',
    location: 'West Hollywood, California',
    locationKey: 'california',
    type: 'apartment',
    beds: 3, baths: 2, sqft: 2200,
    desc: 'Sleek West Hollywood apartment with designer finishes, private terrace, and walkable location.',
    fullDesc: 'Positioned in the heart of West Hollywood\'s design district, this sleek contemporary apartment boasts custom Italian cabinetry, Gaggenau appliances, and a generous private terrace with LA city views. The building features a rooftop pool, private screening room, and a curated art collection in the lobby.',
    img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=75',
    featured: false,
    badge: 'For Sale',
  },
  {
    id: 9,
    title: 'Luxury Condo in Houston',
    price: 680000,
    priceLabel: '$680,000',
    location: 'Houston, Texas',
    locationKey: 'texas',
    type: 'condo',
    beds: 2, baths: 2, sqft: 1900,
    desc: 'High-rise luxury condo in the Galleria area with floor-to-ceiling windows and resort amenities.',
    fullDesc: 'Located in Houston\'s premier Galleria high-rise, this stunning corner unit offers city views through walls of glass. Italian marble flooring, custom built-ins, and a gourmet kitchen define the interiors. Building amenities include a full-service spa, a club-level gym, and valet parking.',
    img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=75',
    featured: false,
    badge: 'For Sale',
  },
];

// ── State ──────────────────────────────────────────────────────
let activeFilter  = 'all';
let searchFilters = { location: '', type: '', price: '' };
let favorites     = new Set(JSON.parse(localStorage.getItem('dh_favorites') || '[]'));
let carouselIndex = 0;
const featuredProps = properties.filter(p => p.featured);

// ═══════════════════════════════════════
// NAVBAR — scroll + sticky
// ═══════════════════════════════════════
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ─ Hamburger menu ─
const hamburger   = document.getElementById('hamburger');
const mobileMenu  = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
// Close on mobile link click
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ─ Dark mode ─
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
let dark = localStorage.getItem('dh_dark') === 'true';

function applyTheme() {
  document.body.classList.toggle('dark', dark);
  themeIcon.className = dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}
applyTheme();

themeToggle.addEventListener('click', () => {
  dark = !dark;
  localStorage.setItem('dh_dark', dark);
  applyTheme();
});

// ═══════════════════════════════════════
// PROPERTY GRID RENDERING
// ═══════════════════════════════════════
function formatPrice(p) {
  return '$' + p.toLocaleString();
}

function createCard(prop, delay = 0) {
  const isFav = favorites.has(prop.id);
  const card = document.createElement('article');
  card.className = 'prop-card';
  card.dataset.type = prop.type;
  card.dataset.location = prop.locationKey;
  card.dataset.price = prop.price;
  card.style.animationDelay = delay + 'ms';

  card.innerHTML = `
    <div class="card-img-wrap">
      <img src="${prop.img}" alt="${prop.title}" loading="lazy" />
      <span class="card-badge${prop.badge === 'Exclusive' || prop.badge === 'Featured' ? ' featured' : ''}">${prop.badge}</span>
      <button class="fav-btn${isFav ? ' active' : ''}" data-id="${prop.id}" aria-label="Save to favourites">
        <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>
      </button>
    </div>
    <div class="card-body">
      <div class="card-price">${formatPrice(prop.price)}</div>
      <h3 class="card-title">${prop.title}</h3>
      <p class="card-location"><i class="fa-solid fa-location-dot"></i>${prop.location}</p>
      <p class="card-desc">${prop.desc}</p>
      <div class="card-meta">
        <div class="card-meta-item"><i class="fa-solid fa-bed"></i>${prop.beds} Beds</div>
        <div class="card-meta-item"><i class="fa-solid fa-bath"></i>${prop.baths} Baths</div>
        <div class="card-meta-item"><i class="fa-solid fa-ruler-combined"></i>${prop.sqft.toLocaleString()} sqft</div>
      </div>
      <button class="view-btn" data-id="${prop.id}">View Details</button>
    </div>
  `;

  // Favourite toggle
  card.querySelector('.fav-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFav(prop.id, card.querySelector('.fav-btn'));
  });

  // View details
  card.querySelector('.view-btn').addEventListener('click', () => openModal(prop));

  return card;
}

function renderGrid(list) {
  const grid = document.getElementById('propertyGrid');
  const noRes = document.getElementById('noResults');
  grid.innerHTML = '';

  if (list.length === 0) {
    noRes.style.display = 'block';
    return;
  }
  noRes.style.display = 'none';
  list.forEach((prop, i) => grid.appendChild(createCard(prop, i * 60)));
}

function getFilteredProperties() {
  return properties.filter(prop => {
    const matchType = activeFilter === 'all' || prop.type === activeFilter;
    const matchLoc  = !searchFilters.location || prop.locationKey === searchFilters.location;
    const matchSearchType = !searchFilters.type  || prop.type === searchFilters.type;
    const matchPrice = !searchFilters.price  || prop.price <= parseInt(searchFilters.price);
    return matchType && matchLoc && matchSearchType && matchPrice;
  });
}

// Initial render
renderGrid(properties);

// ─ Filter chips ─
document.getElementById('filterChips').addEventListener('click', (e) => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  activeFilter = btn.dataset.filter;
  renderGrid(getFilteredProperties());
});

// ─ Reset filters ─
document.getElementById('resetFilters').addEventListener('click', (e) => {
  e.preventDefault();
  activeFilter = 'all';
  searchFilters = { location: '', type: '', price: '' };
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  document.querySelector('.chip[data-filter="all"]').classList.add('active');
  document.getElementById('searchLocation').value = '';
  document.getElementById('searchType').value = '';
  document.getElementById('searchPrice').value = '';
  renderGrid(properties);
});

// ═══════════════════════════════════════
// SEARCH / FILTER (hero search bar)
// ═══════════════════════════════════════
document.getElementById('searchBtn').addEventListener('click', () => {
  searchFilters.location = document.getElementById('searchLocation').value;
  searchFilters.type     = document.getElementById('searchType').value;
  searchFilters.price    = document.getElementById('searchPrice').value;
  activeFilter = 'all';
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  document.querySelector('.chip[data-filter="all"]').classList.add('active');

  // Scroll to listings
  document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });
  // Small delay for smooth scroll to complete before rerender
  setTimeout(() => renderGrid(getFilteredProperties()), 300);
});

// ═══════════════════════════════════════
// FAVOURITES
// ═══════════════════════════════════════
function toggleFav(id, btn) {
  if (favorites.has(id)) {
    favorites.delete(id);
    btn.classList.remove('active');
    btn.innerHTML = '<i class="fa-regular fa-heart"></i>';
  } else {
    favorites.add(id);
    btn.classList.add('active');
    btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
    // Heart burst animation
    btn.style.transform = 'scale(1.4)';
    setTimeout(() => { btn.style.transform = ''; }, 200);
  }
  localStorage.setItem('dh_favorites', JSON.stringify([...favorites]));
}

// ═══════════════════════════════════════
// FEATURED CAROUSEL
// ═══════════════════════════════════════
const carTrack  = document.getElementById('carouselTrack');
const carDots   = document.getElementById('carDots');
let carPerView  = getCarPerView();
let maxIndex    = Math.max(0, featuredProps.length - carPerView);

function getCarPerView() {
  return window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
}

function buildCarousel() {
  carTrack.innerHTML = '';
  carDots.innerHTML = '';
  carPerView = getCarPerView();
  maxIndex = Math.max(0, featuredProps.length - carPerView);
  carouselIndex = 0;

  featuredProps.forEach(prop => {
    const card = document.createElement('div');
    card.className = 'feat-card';
    card.innerHTML = `
      <div class="feat-img"><img src="${prop.img}" alt="${prop.title}" loading="lazy" /></div>
      <div class="feat-body">
        <div class="feat-price">${formatPrice(prop.price)}</div>
        <div class="feat-title">${prop.title}</div>
        <div class="feat-loc"><i class="fa-solid fa-location-dot"></i>${prop.location}</div>
        <button class="feat-btn" data-id="${prop.id}">View Details</button>
      </div>
    `;
    card.querySelector('.feat-btn').addEventListener('click', () => openModal(prop));
    carTrack.appendChild(card);
  });

  // Dots
  const numDots = maxIndex + 1;
  for (let i = 0; i < numDots; i++) {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    carDots.appendChild(dot);
  }

  updateCarousel();
}

function updateCarousel() {
  const cardW = carTrack.children[0]?.offsetWidth || 0;
  const gap = 24;
  const offset = carouselIndex * (cardW + gap);
  carTrack.style.transform = `translateX(-${offset}px)`;

  // Update dots
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === carouselIndex));

  // Arrow states
  document.getElementById('carPrev').disabled = carouselIndex === 0;
  document.getElementById('carNext').disabled = carouselIndex >= maxIndex;
}

function goToSlide(i) {
  carouselIndex = Math.max(0, Math.min(i, maxIndex));
  updateCarousel();
}

document.getElementById('carPrev').addEventListener('click', () => goToSlide(carouselIndex - 1));
document.getElementById('carNext').addEventListener('click', () => goToSlide(carouselIndex + 1));

// Rebuild on resize
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(buildCarousel, 250);
});

buildCarousel();

// ═══════════════════════════════════════
// MODAL
// ═══════════════════════════════════════
const modalOverlay = document.getElementById('modalOverlay');
const modalContent = document.getElementById('modalContent');
const modalClose   = document.getElementById('modalClose');

function openModal(prop) {
  modalContent.innerHTML = `
    <img src="${prop.img}" alt="${prop.title}" class="modal-img" />
    <div class="modal-body">
      <div class="modal-price">${formatPrice(prop.price)}</div>
      <h2 class="modal-title">${prop.title}</h2>
      <p class="modal-loc"><i class="fa-solid fa-location-dot"></i>${prop.location}</p>
      <p class="modal-desc">${prop.fullDesc}</p>
      <div class="modal-meta">
        <div class="modal-meta-item"><i class="fa-solid fa-bed"></i>${prop.beds} Bedrooms</div>
        <div class="modal-meta-item"><i class="fa-solid fa-bath"></i>${prop.baths} Bathrooms</div>
        <div class="modal-meta-item"><i class="fa-solid fa-ruler-combined"></i>${prop.sqft.toLocaleString()} sq ft</div>
        <div class="modal-meta-item"><i class="fa-solid fa-tag"></i>${prop.badge}</div>
      </div>
      <button class="modal-cta">Schedule a Viewing</button>
    </div>
  `;
  modalContent.querySelector('.modal-cta').addEventListener('click', () => {
    closeModal();
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ═══════════════════════════════════════
// CONTACT FORM VALIDATION
// ═══════════════════════════════════════
const form = document.getElementById('contactForm');

function setError(inputId, errId, msg) {
  const input = document.getElementById(inputId);
  const err   = document.getElementById(errId);
  if (msg) {
    input.classList.add('error');
    err.textContent = msg;
    return false;
  } else {
    input.classList.remove('error');
    err.textContent = '';
    return true;
  }
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = document.getElementById('cName').value.trim();
  const email   = document.getElementById('cEmail').value.trim();
  const message = document.getElementById('cMessage').value.trim();

  let valid = true;

  valid = setError('cName', 'errName', name.length < 2 ? 'Please enter your full name.' : '') && valid;
  valid = setError('cEmail', 'errEmail', !validateEmail(email) ? 'Please enter a valid email address.' : '') && valid;
  valid = setError('cMessage', 'errMsg', message.length < 10 ? 'Message must be at least 10 characters.' : '') && valid;

  if (!valid) return;

  // Success state
  const btn = form.querySelector('.submit-btn');
  btn.textContent = 'Sending…';
  btn.disabled = true;

  setTimeout(() => {
    document.getElementById('formSuccess').textContent = '✓ Thank you! We\'ll be in touch within 24 hours.';
    form.reset();
    btn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
    btn.disabled = false;
    setTimeout(() => {
      document.getElementById('formSuccess').textContent = '';
    }, 5000);
  }, 1200);
});

// Live field clearing on input
['cName', 'cEmail', 'cMessage'].forEach(id => {
  document.getElementById(id).addEventListener('input', function () {
    this.classList.remove('error');
  });
});

// ═══════════════════════════════════════
// SCROLL REVEAL (IntersectionObserver)
// ═══════════════════════════════════════
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

function observeReveal(selector) {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s`;
    revealObserver.observe(el);
  });
}

observeReveal('.trust-item');
observeReveal('.contact-item');