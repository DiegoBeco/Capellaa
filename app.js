/* ==========================================================================
   CAPELLA JOYERÍA .925 - LÓGICA INTERACTIVA, BOOTSTRAP POPOVERS/TOOLTIPS Y CARRITO
   ========================================================================== */

const CAPELLA_PRODUCTS = [
  {
    id: "anillo-estrella",
    nombre: "Anillo Estrella",
    categoria: "Anillos",
    precio: 299,
    material: "Plata .925 con zirconia",
    disponibilidad: "En stock",
    destacado: true,
    nuevo: true,
    imagen: "img/anillo-estrella.jpg",
    galeria: [
      "img/anillo-estrella.jpg",
      "img/anillo-estrella-2.jpg",
      "img/anillo-estrella-box.jpg"
    ],
    descripcionCorta: "Un diseño elegante y atemporal que brilla en cada detalle. Perfecto para cualquier ocasión.",
    descripcionLarga: "Anillo de plata .925 con zirconia central en corte estrella, diseño minimalista y elegante con acabado pulido espejo hipoalergénico."
  },
  {
    id: "collar-aurora",
    nombre: "Collar Aurora",
    categoria: "Collares y cadenas",
    precio: 399,
    material: "Plata .925 ley garantizada",
    disponibilidad: "En stock",
    destacado: true,
    nuevo: false,
    imagen: "img/collar-aurora.jpg",
    galeria: [
      "img/collar-aurora.jpg",
      "img/anillo-estrella-box.jpg"
    ],
    descripcionCorta: "Collar delicado con punto de luz que aporta distinción y suavidad al cuello.",
    descripcionLarga: "Collar elaborado en plata esterlina .925 de 45 cm de longitud con broche de seguridad y dije de cristal brillante."
  },
  {
    id: "pulsera-infinity",
    nombre: "Pulsera Infinity",
    categoria: "Pulseras",
    precio: 349,
    material: "Plata .925",
    disponibilidad: "En stock",
    destacado: false,
    nuevo: true,
    imagen: "img/pulsera-infinity.jpg",
    galeria: [
      "img/pulsera-infinity.jpg",
      "img/anillo-estrella-box.jpg"
    ],
    descripcionCorta: "Símbolo de conexión eterna en un brazalete ligero y ajustable.",
    descripcionLarga: "Pulsera fina de plata .925 con eslabones reforzados y dije central de infinito pulido a mano."
  },
  {
    id: "aretes-luna",
    nombre: "Aretes Luna",
    categoria: "Aretes",
    precio: 249,
    material: "Plata .925",
    disponibilidad: "En stock",
    destacado: true,
    nuevo: true,
    imagen: "img/aretes-luna.jpg",
    galeria: [
      "img/aretes-luna.jpg",
      "img/anillo-estrella-box.jpg"
    ],
    descripcionCorta: "Aretes colgantes con silueta lunar que enmarcan el rostro con sutileza.",
    descripcionLarga: "Par de aretes en plata .925 con gancho ergonómico y acabado brillante resistente al deslustre."
  },
  {
    id: "dije-corazon",
    nombre: "Dije Corazón",
    categoria: "Dijes y accesorios",
    precio: 199,
    material: "Plata .925",
    disponibilidad: "En stock",
    destacado: false,
    nuevo: false,
    imagen: "img/dije-corazon.jpg",
    galeria: [
      "img/dije-corazon.jpg",
      "img/anillo-estrella-box.jpg"
    ],
    descripcionCorta: "Dije minimalista de corazón ideal para combinar con cualquier cadena Capella.",
    descripcionLarga: "Dije de plata .925 con contorno suave y argolla universal compatible con cadenas delgadas y medianas."
  },
  {
    id: "cadena-clasica",
    nombre: "Cadena Clásica",
    categoria: "Collares y cadenas",
    precio: 449,
    material: "Plata .925 italiana",
    disponibilidad: "En stock",
    destacado: false,
    nuevo: false,
    imagen: "img/cadena-clasica.jpg",
    galeria: [
      "img/cadena-clasica.jpg",
      "img/anillo-estrella-box.jpg"
    ],
    descripcionCorta: "Cadena versátil de tejido fino para usar sola o acompañada de tu dije favorito.",
    descripcionLarga: "Cadena de plata .925 de 50 cm con tejido barbado fino y cierre de reasa reforzado."
  },
  {
    id: "anillo-solitario",
    nombre: "Anillo Destello Solitario",
    categoria: "Anillos",
    precio: 329,
    material: "Plata .925",
    disponibilidad: "En stock",
    destacado: false,
    nuevo: true,
    imagen: "img/anillo-solitario.jpg",
    galeria: [
      "img/anillo-solitario.jpg",
      "img/anillo-estrella-box.jpg"
    ],
    descripcionCorta: "Argolla delgada con montaje clásico que resalta la pureza de la plata .925.",
    descripcionLarga: "Anillo fabricado artesanalmente en plata .925 con engaste de cuatro uñas y brillo duradero."
  },
  {
    id: "pulsera-eslabones",
    nombre: "Pulsera Estelar",
    categoria: "Pulseras",
    precio: 389,
    material: "Plata .925",
    disponibilidad: "Últimas piezas",
    destacado: false,
    nuevo: false,
    imagen: "img/pulsera-eslabones.jpg",
    galeria: [
      "img/pulsera-eslabones.jpg",
      "img/anillo-estrella-box.jpg"
    ],
    descripcionCorta: "Brazalete de eslabones modernos con extensión ajustable de 16 a 19 cm.",
    descripcionLarga: "Pulsera de plata .925 ideal para uso diario o eventos formales gracias a su diseño equilibrado."
  }
];

// ==========================================================================
// 1. INICIALIZACIÓN DE BOOTSTRAP TOOLTIPS Y POPOVERS
// ==========================================================================
function initBootstrapInteractiveComponents() {
  // Inicializar todos los Tooltips de Bootstrap 5
  const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  [...tooltipTriggerList].forEach(tooltipTriggerEl => {
    new bootstrap.Tooltip(tooltipTriggerEl);
  });

  // Inicializar todos los Popovers de Bootstrap 5
  const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
  [...popoverTriggerList].forEach(popoverTriggerEl => {
    new bootstrap.Popover(popoverTriggerEl, {
      html: true
    });
  });
}

// ==========================================================================
// 2. GESTIÓN DEL CARRITO DE COMPRAS (LocalStorage + Offcanvas)
// ==========================================================================
function getCart() {
  try {
    return JSON.parse(localStorage.getItem("capella_cart")) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("capella_cart", JSON.stringify(cart));
  updateCartUI();
}

function addToCart(productId, qty = 1) {
  const product = CAPELLA_PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.cantidad += qty;
  } else {
    cart.push({
      id: product.id,
      nombre: product.nombre,
      precio: product.precio,
      imagen: product.imagen,
      cantidad: qty
    });
  }
  saveCart(cart);
  showToast(`"${product.nombre}" se agregó a tu bolsa Capella.`);
}

function removeFromCart(productId) {
  const cart = getCart().filter(item => item.id !== productId);
  saveCart(cart);
}

function updateCartItemQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.cantidad += delta;
  if (item.cantidad <= 0) {
    removeFromCart(productId);
  } else {
    saveCart(cart);
  }
}

function clearCart() {
  saveCart([]);
}

function updateCartUI() {
  const cart = getCart();
  const totalItems = cart.reduce((acc, item) => acc + item.cantidad, 0);
  const totalAmount = cart.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

  document.querySelectorAll(".cart-badge-count").forEach(badge => {
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? "inline-block" : "none";
  });

  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const cartTotalEl = document.getElementById("cartTotalAmount");
  const checkoutBtn = document.getElementById("btnFinalizarCompra");

  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="text-center py-5">
        <i class="bi bi-bag text-muted" style="font-size: 2.5rem;"></i>
        <p class="mt-3 text-muted mb-3">Tu bolsa de compras está vacía.</p>
        <a href="catalogo.html" class="btn btn-capella-wine btn-sm">Explorar catálogo</a>
      </div>
    `;
    if (cartTotalEl) cartTotalEl.textContent = "$0 MXN";
    if (checkoutBtn) checkoutBtn.disabled = true;
    return;
  }

  if (checkoutBtn) checkoutBtn.disabled = false;
  if (cartTotalEl) cartTotalEl.textContent = `$${totalAmount.toLocaleString("es-MX")} MXN`;

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="d-flex align-items-center gap-3 border-bottom pb-3 mb-3">
      <img src="${item.imagen}" alt="${item.nombre}" width="64" height="64" class="rounded object-fit-cover border">
      <div class="flex-grow-1">
        <h6 class="mb-0 fw-semibold">${item.nombre}</h6>
        <small class="text-muted">$${item.precio} MXN c/u</small>
        <div class="d-flex align-items-center gap-2 mt-2">
          <button type="button" class="btn btn-outline-secondary btn-sm py-0 px-2" onclick="updateCartItemQty('${item.id}', -1)" aria-label="Disminuir">-</button>
          <span class="fw-semibold small">${item.cantidad}</span>
          <button type="button" class="btn btn-outline-secondary btn-sm py-0 px-2" onclick="updateCartItemQty('${item.id}', 1)" aria-label="Aumentar">+</button>
        </div>
      </div>
      <div class="text-end">
        <div class="fw-bold text-dark">$${(item.precio * item.cantidad).toLocaleString("es-MX")}</div>
        <button type="button" class="btn btn-link text-danger btn-sm p-0 mt-1 text-decoration-none" onclick="removeFromCart('${item.id}')">
          <small>Quitar</small>
        </button>
      </div>
    </div>
  `).join("");
}

function showToast(message) {
  let toastContainer = document.getElementById("capellaToastContainer");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "capellaToastContainer";
    toastContainer.className = "toast-container position-fixed bottom-0 end-0 p-3";
    toastContainer.style.zIndex = "1080";
    document.body.appendChild(toastContainer);
  }

  const toastEl = document.createElement("div");
  toastEl.className = "toast align-items-center text-bg-dark border-0";
  toastEl.style.backgroundColor = "#0E1A40";
  toastEl.setAttribute("role", "alert");
  toastEl.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">
        <i class="bi bi-stars me-2 text-warning"></i>${message}
      </div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Cerrar"></button>
    </div>
  `;
  toastContainer.appendChild(toastEl);
  const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
  toast.show();
  toastEl.addEventListener("hidden.bs.toast", () => toastEl.remove());
}

// ==========================================================================
// 3. BUSCADOR RÁPIDO EN MODAL (Lupa del Header)
// ==========================================================================
function initQuickSearch() {
  const searchInput = document.getElementById("quickSearchInput");
  const searchResults = document.getElementById("quickSearchResults");
  if (!searchInput || !searchResults) return;

  const renderSearch = (query) => {
    const q = query.trim().toLowerCase();
    const matches = q
      ? CAPELLA_PRODUCTS.filter(p =>
          p.nombre.toLowerCase().includes(q) ||
          p.categoria.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q)
        )
      : CAPELLA_PRODUCTS.slice(0, 4);

    if (matches.length === 0) {
      searchResults.innerHTML = `<p class="text-muted text-center my-3">No se encontraron piezas para "${query}".</p>`;
      return;
    }

    searchResults.innerHTML = matches.map(p => `
      <a href="detalle-producto.html?id=${p.id}" class="list-group-item list-group-item-action d-flex align-items-center gap-3 py-2">
        <img src="${p.imagen}" alt="${p.nombre}" width="50" height="50" class="rounded object-fit-cover">
        <div class="flex-grow-1">
          <div class="fw-semibold text-dark">${p.nombre}</div>
          <small class="text-muted">${p.categoria} · ${p.material}</small>
        </div>
        <span class="fw-bold" style="color: #591E2E;">$${p.precio} MXN</span>
      </a>
    `).join("");
  };

  renderSearch("");
  searchInput.addEventListener("input", (e) => renderSearch(e.target.value));
}

// ==========================================================================
// 4. LÓGICA ESPECÍFICA DE PÁGINA: CATÁLOGO (catalogo.html)
// ==========================================================================
function initCatalogPage() {
  const grid = document.getElementById("catalogProductsGrid");
  if (!grid) return;

  let selectedCategory = "Todas";
  let maxPrice = 500;
  let sortOrder = "default";

  // Revisar si viene categoría por URL (?cat=Anillos)
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get("cat")) {
    selectedCategory = urlParams.get("cat");
  }

  const priceRange = document.getElementById("priceRangeInput");
  const priceLabel = document.getElementById("priceRangeValue");
  const sortSelect = document.getElementById("sortOrderSelect");
  const btnFiltrar = document.getElementById("btnAplicarFiltros");
  const btnLimpiar = document.getElementById("btnLimpiarFiltros");
  const categoryBtns = document.querySelectorAll(".category-filter-btn");
  const countLabel = document.getElementById("catalogResultCount");

  const updateActiveCategoryUI = () => {
    categoryBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.category === selectedCategory);
    });
  };

  const renderProducts = () => {
    let filtered = CAPELLA_PRODUCTS.filter(p => {
      const catMatch = selectedCategory === "Todas" || p.categoria === selectedCategory;
      const priceMatch = p.precio <= maxPrice;
      return catMatch && priceMatch;
    });

    if (sortOrder === "price-asc") {
      filtered.sort((a, b) => a.precio - b.precio);
    } else if (sortOrder === "price-desc") {
      filtered.sort((a, b) => b.precio - a.precio);
    }

    if (countLabel) {
      countLabel.textContent = `Mostrando ${filtered.length} ${filtered.length === 1 ? "pieza" : "piezas"}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="col-12 text-center py-5">
          <h3 class="h5">No hay joyas con estos criterios</h3>
          <p class="text-muted">Intenta aumentar el rango de precio o selecciona otra categoría.</p>
          <button type="button" class="btn btn-capella-outline btn-sm" onclick="document.getElementById('btnLimpiarFiltros').click()">Mostrar todo el catálogo</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(p => `
      <div class="col-sm-6 col-lg-4">
        <article class="product-card">
          <div class="product-card-img-wrap">
            <img src="${p.imagen}" alt="${p.nombre}">
            ${p.nuevo ? '<span class="badge badge-nuevo position-absolute top-0 start-0 m-2">Nuevo</span>' : ''}
            <button type="button"
              class="btn btn-light btn-sm rounded-circle position-absolute top-0 end-0 m-2 shadow-sm"
              data-bs-toggle="popover"
              data-bs-trigger="focus"
              data-bs-placement="left"
              title="Especificaciones Plata .925"
              data-bs-content="<strong>Material:</strong> ${p.material}<br><strong>Disponibilidad:</strong> ${p.disponibilidad}<br>Incluye estuche Capella.">
              <i class="bi bi-info-circle text-dark"></i>
            </button>
          </div>
          <div class="p-3 d-flex flex-column flex-grow-1 text-center">
            <span class="text-muted small mb-1">${p.categoria}</span>
            <h3 class="h6 fw-bold mb-1">${p.nombre}</h3>
            <p class="product-price mb-1">$${p.precio} MXN</p>
            <p class="small text-muted mb-3">${p.material}</p>
            <div class="mt-auto d-grid gap-2">
              <a href="detalle-producto.html?id=${p.id}" class="btn btn-capella-wine btn-sm" data-bs-toggle="tooltip" title="Consultar fotografías y detalles de ${p.nombre}">
                Ver detalles
              </a>
              <button type="button" class="btn btn-capella-outline btn-sm" onclick="addToCart('${p.id}', 1)" data-bs-toggle="tooltip" title="Añadir directamente a tu bolsa">
                <i class="bi bi-bag-plus me-1"></i>Agregar
              </button>
            </div>
          </div>
        </article>
      </div>
    `).join("");

    // Re-inicializar tooltips y popovers de las tarjetas recién renderizadas
    initBootstrapInteractiveComponents();
  };

  categoryBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      selectedCategory = btn.dataset.category;
      updateActiveCategoryUI();
      renderProducts();
    });
  });

  if (priceRange && priceLabel) {
    priceRange.addEventListener("input", () => {
      priceLabel.textContent = `$0 – $${priceRange.value} MXN`;
    });
  }

  if (btnFiltrar) {
    btnFiltrar.addEventListener("click", () => {
      if (priceRange) maxPrice = parseInt(priceRange.value, 10);
      renderProducts();
      showToast(`Filtros aplicados: hasta $${maxPrice} MXN`);
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      sortOrder = sortSelect.value;
      renderProducts();
    });
  }

  if (btnLimpiar) {
    btnLimpiar.addEventListener("click", () => {
      selectedCategory = "Todas";
      maxPrice = 500;
      sortOrder = "default";
      if (priceRange) priceRange.value = 500;
      if (priceLabel) priceLabel.textContent = "$0 – $500 MXN";
      if (sortSelect) sortSelect.value = "default";
      updateActiveCategoryUI();
      renderProducts();
      showToast("Filtros restablecidos.");
    });
  }

  updateActiveCategoryUI();
  renderProducts();
}

// ==========================================================================
// 5. LÓGICA ESPECÍFICA DE PÁGINA: DETALLE DE PRODUCTO (detalle-producto.html)
// ==========================================================================
function initProductDetailPage() {
  const detailContainer = document.getElementById("productDetailSection");
  if (!detailContainer) return;

  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id") || "anillo-estrella";
  const product = CAPELLA_PRODUCTS.find(p => p.id === productId) || CAPELLA_PRODUCTS[0];

  document.title = `${product.nombre} | Capella Joyería .925`;
  document.getElementById("detailProductName").textContent = product.nombre;
  document.getElementById("detailProductPrice").textContent = `$${product.precio} MXN`;
  document.getElementById("detailProductMaterial").textContent = product.material;
  document.getElementById("detailProductStock").textContent = product.disponibilidad;
  document.getElementById("detailProductShortDesc").textContent = product.descripcionCorta;
  document.getElementById("detailProductLongDesc").textContent = product.descripcionLarga;
  document.getElementById("breadcrumbProductName").textContent = product.nombre;

  const mainImg = document.getElementById("detailMainImage");
  const thumbsWrap = document.getElementById("detailThumbnails");
  mainImg.src = product.galeria[0];
  mainImg.alt = product.nombre;

  thumbsWrap.innerHTML = product.galeria.map((imgSrc, idx) => `
    <button type="button" class="thumb-btn ${idx === 0 ? "active" : ""}" data-img="${imgSrc}" aria-label="Ver fotografía ${idx + 1}">
      <img src="${imgSrc}" alt="${product.nombre} vista ${idx + 1}">
    </button>
  `).join("");

  thumbsWrap.querySelectorAll(".thumb-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      mainImg.src = btn.dataset.img;
      thumbsWrap.querySelectorAll(".thumb-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Control de cantidad (+ / -)
  const qtyInput = document.getElementById("detailQtyInput");
  document.getElementById("btnQtyMinus").addEventListener("click", () => {
    const val = Math.max(1, parseInt(qtyInput.value || "1", 10) - 1);
    qtyInput.value = val;
  });
  document.getElementById("btnQtyPlus").addEventListener("click", () => {
    const val = Math.min(20, parseInt(qtyInput.value || "1", 10) + 1);
    qtyInput.value = val;
  });

  // Botón Agregar al carrito
  document.getElementById("btnDetailAddToCart").addEventListener("click", () => {
    const qty = Math.max(1, parseInt(qtyInput.value || "1", 10));
    addToCart(product.id, qty);
  });

  // Botón Comprar ahora (agrega y abre Offcanvas del carrito)
  document.getElementById("btnDetailBuyNow").addEventListener("click", () => {
    const qty = Math.max(1, parseInt(qtyInput.value || "1", 10));
    addToCart(product.id, qty);
    const offcanvasEl = document.getElementById("cartOffcanvas");
    if (offcanvasEl) {
      const bsOffcanvas = bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl);
      bsOffcanvas.show();
    }
  });
}

// ==========================================================================
// 6. LÓGICA ESPECÍFICA DE PÁGINA: CONTACTO (contacto.html)
// ==========================================================================
function initContactPage() {
  const contactForm = document.getElementById("capellaContactForm");
  if (!contactForm) return;

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!contactForm.checkValidity()) {
      e.stopPropagation();
      contactForm.classList.add("was-validated");
      return;
    }

    const nombre = document.getElementById("contactName").value.trim();
    const alertBox = document.getElementById("contactFormAlert");
    alertBox.innerHTML = `
      <div class="alert alert-success alert-dismissible fade show mt-3" role="alert">
        <strong>¡Gracias, ${nombre}!</strong> Hemos recibido tu mensaje. Nuestro equipo de atención Capella te responderá a la brevedad.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
      </div>
    `;
    contactForm.reset();
    contactForm.classList.remove("was-validated");
  });
}

// ==========================================================================
// EJECUCIÓN AL CARGAR EL DOM
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initBootstrapInteractiveComponents();
  updateCartUI();
  initQuickSearch();
  initCatalogPage();
  initProductDetailPage();
  initContactPage();

  const btnCheckout = document.getElementById("btnFinalizarCompra");
  if (btnCheckout) {
    btnCheckout.addEventListener("click", () => {
      clearCart();
      const offcanvasEl = document.getElementById("cartOffcanvas");
      if (offcanvasEl) {
        const bsOffcanvas = bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl);
        bsOffcanvas.hide();
      }
      showToast("¡Pedido confirmado! Gracias por comprar en Capella Joyería .925.");
    });
  }
});
