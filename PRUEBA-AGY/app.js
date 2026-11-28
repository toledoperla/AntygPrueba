const CATALOG = [
  {
    id: 1,
    name: 'Esmalte Gel Rosa Cuarzo',
    category: 'esmaltes',
    price: 18.0,
    desc: 'Gel semipermanente translúcido de tono rosa pálido y brillo vítreo.',
    img: './assets/prod-01.jpg'
  },
  {
    id: 2,
    name: 'Gel Semipermanente Rosa Leche',
    category: 'esmaltes',
    price: 21.0,
    desc: 'Acabado lechoso rosa claro de alta duración con brillo efecto espejo.',
    img: 'https://images.unsplash.com/photo-1610992015762-45dca7fa3a85?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    name: 'Esmalte Malva Aterciopelado',
    category: 'esmaltes',
    price: 17.5,
    desc: 'Cobertura cremosa de alta pigmentación en tono malva empolvado.',
    img: './assets/prod-03.jpg'
  },
  {
    id: 4,
    name: 'Set Press-On French Rosa',
    category: 'nail-art',
    price: 34.0,
    desc: '24 uñas reutilizables punta almendra con francesa delicada en bandeja.',
    img: './assets/prod-06.jpg'
  },
  {
    id: 5,
    name: 'Colección Cuarteto Pastel Gel',
    category: 'esmaltes',
    price: 46.0,
    desc: 'Set de cuatro esmaltes en tonos rosa, coral y lavanda de secado en lámpara.',
    img: 'https://images.unsplash.com/photo-1763987300719-fd27c51a3227?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6,
    name: 'Uñas French Almendra Clásica',
    category: 'nail-art',
    price: 32.0,
    desc: 'Diseño translúcido con punta francesa suave y acabado natural brillante.',
    img: 'https://images.unsplash.com/photo-1612887390768-fb02affea7a6?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 7,
    name: 'Aceite de Cutícula con Rosas',
    category: 'cuidado',
    price: 24.0,
    desc: 'Mezcla nutritiva de jojoba y almendras dulces infusionada con pétalos secos.',
    img: './assets/prod-11.jpg'
  },
  {
    id: 8,
    name: 'Apliques Perla y Relieve 3D',
    category: 'nail-art',
    price: 24.0,
    desc: 'Microesferas doradas y detalles nacarados para diseños sobre base rosa.',
    img: 'https://images.unsplash.com/photo-1769687209448-025548dfca8b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 9,
    name: 'Crema de Manos Peonía',
    category: 'cuidado',
    price: 26.0,
    desc: 'Hidratación ligera con manteca de karité y aroma floral de peonía.',
    img: './assets/prod-12.jpg'
  },
  {
    id: 10,
    name: 'Trío Tierra y Malva Studio',
    category: 'esmaltes',
    price: 39.0,
    desc: 'Tres tonos neutros y rosados de textura fluida para manicura cotidiana.',
    img: 'https://images.unsplash.com/photo-1759526997116-c8f4f2431869?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 11,
    name: 'Glitter Plateado y Malva Fest',
    category: 'nail-art',
    price: 22.0,
    desc: 'Combinación de esmalte malva, blanco cremoso y purpurina fina plateada.',
    img: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 12,
    name: 'Bálsamo Labial Péptidos Rosa',
    category: 'belleza',
    price: 23.0,
    desc: 'Gloss hidratante efecto volumen con tono rosa suave y acabado jugoso.',
    img: './assets/prod-17.jpg'
  },
  {
    id: 13,
    name: 'Set Cromado Rosa y Perla',
    category: 'nail-art',
    price: 38.0,
    desc: 'Acabado espejo rosa empolvado con relieves metálicos y brillo perlado.',
    img: 'https://images.unsplash.com/photo-1777287216954-2b4b22bb6bf2?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 14,
    name: 'Servicio Spa Manicura y Lima',
    category: 'cuidado',
    price: 45.0,
    desc: 'Limado anatómico, preparación de cutícula y sellado bajo lámpara UV.',
    img: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 15,
    name: 'Masaje Hidratante de Manos',
    category: 'cuidado',
    price: 35.0,
    desc: 'Ritual relajante con emulsión tibia de rosas para suavizar piel y cutículas.',
    img: 'https://images.unsplash.com/photo-1757689314932-bec6e9c39e51?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 16,
    name: 'Bálsamo Botánico en Tubo',
    category: 'belleza',
    price: 27.0,
    desc: 'Crema calmante multifunción para rostro y manos en envase rosa pastel.',
    img: 'https://images.unsplash.com/photo-1590393802688-ab3fd7c186f2?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 17,
    name: 'Sellador Nutritivo French Natural',
    category: 'cuidado',
    price: 20.0,
    desc: 'Tratamiento transparente fortalecedor que protege y da brillo saludable.',
    img: 'https://images.unsplash.com/photo-1690749138086-7422f71dc159?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 18,
    name: 'Kit de Brochas Glitter Rosa',
    category: 'belleza',
    price: 34.0,
    desc: 'Cinco brochas suaves de cerdas rosadas para rubor, polvo e iluminador.',
    img: 'https://images.unsplash.com/photo-1725792828216-20c2bdcc501c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 19,
    name: 'Labial Líquido Malva Velvet',
    category: 'belleza',
    price: 25.0,
    desc: 'Fórmula aterciopelada de larga duración en tono rosa malva.',
    img: 'https://images.unsplash.com/photo-1725792824896-1f72d0fcc997?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 20,
    name: 'Polvo Suelto Pétalo con Brocha',
    category: 'belleza',
    price: 38.0,
    desc: 'Polvo mineral traslúcido en tono durazno rosado para sellar con luminosidad.',
    img: 'https://images.unsplash.com/photo-1503236823255-94609f598e71?auto=format&fit=crop&w=800&q=80'
  }
];

const INITIAL_BATCH = 12;
const SCROLL_BATCH = 4;

let currentCategory = 'all';
let renderedCount = 0;
let isLoading = false;
let cart = [];

const productGrid = document.getElementById('productGrid');
const productCounter = document.getElementById('productCounter');
const scrollSentinel = document.getElementById('scrollSentinel');
const endMessage = document.getElementById('endMessage');
const navLinks = document.querySelectorAll('.nav-link');

const cartBtn = document.getElementById('cartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const closeLoginBtn = document.getElementById('closeLoginBtn');
const loginForm = document.getElementById('loginForm');
const overlay = document.getElementById('overlay');

function getFilteredCatalog() {
  if (currentCategory === 'all') return CATALOG;
  return CATALOG.filter((item) => item.category === currentCategory);
}

function createSkeletonCard() {
  const card = document.createElement('article');
  card.className = 'skeleton-card';
  card.setAttribute('aria-hidden', 'true');
  card.innerHTML = `
    <div class="skeleton-box skeleton-img"></div>
    <div class="skeleton-body">
      <div class="skeleton-box skeleton-title"></div>
      <div class="skeleton-box skeleton-text"></div>
      <div class="skeleton-box skeleton-text short"></div>
      <div class="skeleton-footer">
        <div class="skeleton-box skeleton-price"></div>
        <div class="skeleton-box skeleton-btn"></div>
      </div>
    </div>
  `;
  return card;
}

function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card fade-in';
  card.innerHTML = `
    <div class="product-image-wrap">
      <img class="product-image" src="${product.img}" alt="${product.name}" loading="lazy" />
    </div>
    <div class="product-body">
      <h3 class="product-name">${product.name}</h3>
      <p class="product-desc">${product.desc}</p>
      <div class="product-footer">
        <span class="product-price">$${product.price.toFixed(2)}</span>
        <button class="add-btn" data-id="${product.id}">Agregar</button>
      </div>
    </div>
  `;
  return card;
}

function simulateFetchProducts(batchSize, delayMs) {
  const list = getFilteredCatalog();
  if (isLoading || renderedCount >= list.length) return;

  isLoading = true;
  const remaining = list.length - renderedCount;
  const countToLoad = Math.min(batchSize, remaining);

  const skeletons = [];
  for (let i = 0; i < countToLoad; i++) {
    const sk = createSkeletonCard();
    skeletons.push(sk);
    productGrid.appendChild(sk);
  }

  setTimeout(() => {
    const nextItems = list.slice(renderedCount, renderedCount + countToLoad);
    skeletons.forEach((sk, idx) => {
      const product = nextItems[idx];
      if (product) {
        const card = createProductCard(product);
        productGrid.replaceChild(card, sk);
      } else {
        sk.remove();
      }
    });

    renderedCount += nextItems.length;
    isLoading = false;
    updateCounter(list.length);
  }, delayMs);
}

function updateCounter(total) {
  productCounter.textContent = `Mostrando ${renderedCount} de ${total} productos`;
  endMessage.hidden = renderedCount < total;
}

function resetAndLoad() {
  productGrid.innerHTML = '';
  renderedCount = 0;
  isLoading = false;
  endMessage.hidden = true;
  productCounter.textContent = 'Cargando productos...';
  simulateFetchProducts(INITIAL_BATCH, 900);
}

// Scroll infinito con IntersectionObserver
const observer = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting && !isLoading) {
      const list = getFilteredCatalog();
      if (renderedCount < list.length) {
        simulateFetchProducts(SCROLL_BATCH, 700);
      }
    }
  },
  { rootMargin: '120px' }
);
observer.observe(scrollSentinel);

// Navegación por categorías
navLinks.forEach((btn) => {
  btn.addEventListener('click', () => {
    navLinks.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.dataset.category;
    resetAndLoad();
  });
});

// Carrito
function renderCart() {
  cartCountEl.textContent = cart.reduce((acc, item) => acc + item.qty, 0);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="empty-cart">Tu carrito está vacío.</p>';
    cartTotalEl.textContent = '$0.00';
    return;
  }

  cartItemsEl.innerHTML = '';
  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.qty;
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <div class="cart-item-info">
        <h4>${item.name} (x${item.qty})</h4>
        <span>$${(item.price * item.qty).toFixed(2)}</span>
      </div>
      <button class="remove-item-btn" data-remove-id="${item.id}">Quitar</button>
    `;
    cartItemsEl.appendChild(row);
  });

  cartTotalEl.textContent = `$${total.toFixed(2)}`;
}

productGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.add-btn');
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const product = CATALOG.find((p) => p.id === id);
  if (!product) return;

  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();

  btn.textContent = 'Agregado';
  setTimeout(() => {
    btn.textContent = 'Agregar';
  }, 850);
});

cartItemsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.remove-item-btn');
  if (!btn) return;
  const id = Number(btn.dataset.removeId);
  cart = cart.filter((item) => item.id !== id);
  renderCart();
});

function closeAllModals() {
  overlay.hidden = true;
  cartDrawer.hidden = true;
  loginModal.hidden = true;
}

cartBtn.addEventListener('click', () => {
  closeAllModals();
  overlay.hidden = false;
  cartDrawer.hidden = false;
});

loginBtn.addEventListener('click', () => {
  closeAllModals();
  overlay.hidden = false;
  loginModal.hidden = false;
});

closeCartBtn.addEventListener('click', closeAllModals);
closeLoginBtn.addEventListener('click', closeAllModals);
overlay.addEventListener('click', closeAllModals);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAllModals();
});

checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) return;
  alert('Pedido confirmado. Gracias por tu compra en KŌBŌ.');
  cart = [];
  renderCart();
  closeAllModals();
});

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Sesión iniciada correctamente.');
  loginForm.reset();
  closeAllModals();
});

// Carga inicial
resetAndLoad();
