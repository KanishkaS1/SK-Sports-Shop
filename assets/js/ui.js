const fmt = (n) => `₹${n.toLocaleString("en-IN")}`;

function starsHTML(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return `<span class="stars" aria-label="Rating: ${rating} out of 5">
    ${"★".repeat(full)}${"½".repeat(half)}${"☆".repeat(empty)}
    <span class="stars__val">${rating}</span>
  </span>`;
}

function productCardHTML(p) {
    const wished = wishlist.has(p.id);
    return `
    <article class="product-card" data-product-id="${p.id}">
      <a href="#product/${p.id}" class="product-card__img-link" aria-label="View ${p.name}">
        <img src="${p.img}" alt="${p.name}" class="product-card__img" width="300" height="270" loading="lazy">
      </a>
      <button class="btn--heart ${wished ? "btn--heart--active" : ""}" data-id="${p.id}"
        aria-label="${wished ? "Remove from" : "Add to"} wishlist" aria-pressed="${wished}">♥</button>
      ${starsHTML(RATINGS[p.id] || 4.0)}
      <h3 class="product-card__name">${p.name}</h3>
      <p class="product-card__desc">${p.desc}</p>
      <p class="product-card__price">${fmt(p.price)}</p>
      <button class="btn--buy" aria-label="Add ${p.name} to cart">Buy Now</button>
    </article>`;
}

function bindBuyButtons(container) {
    container.querySelectorAll(".btn--buy").forEach((btn) => {
        btn.addEventListener("click", () => {
            const card = btn.closest("[data-product-id]");
            const p = PRODUCTS.find((x) => x.id === card?.dataset.productId);
            if (p) cart.add({ id: p.id, name: p.name, price: p.price, img: p.img });
        });
    });
}

function bindHeartButtons(container) {
    container.querySelectorAll(".btn--heart").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const id = btn.dataset.id;
            wishlist.toggle(id);
            btn.classList.toggle("btn--heart--active", wishlist.has(id));
            btn.setAttribute("aria-pressed", wishlist.has(id));
            showToast(wishlist.has(id) ? "❤️ Added to wishlist" : "🤍 Removed from wishlist", "info");
        });
    });
}

function bindCategoryCards(container) {
    container.querySelectorAll(".category-card").forEach((card) => {
        const navigate = () => {
            location.hash = `category/${card.dataset.category}`;
        };
        card.addEventListener("click", navigate);
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") navigate();
        });
    });
}

function bindProductFilters(container) {
    const buttons = container.querySelectorAll(".filter-btn");
    const grid = container.querySelector("#products-grid");
    if (!buttons.length || !grid) return;

    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            buttons.forEach((b) => b.classList.remove("filter-btn--active"));
            btn.classList.add("filter-btn--active");

            const filter = btn.dataset.filter;
            const filtered = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);
            grid.innerHTML = filtered.map(productCardHTML).join("");
            bindBuyButtons(grid);
            bindHeartButtons(grid);
        });
    });
}

function updateActiveNav(view) {
    document.querySelectorAll(".nav__link").forEach((link) => {
        const isActive = link.dataset.route === view || (view === "category" && link.dataset.route === "home");
        link.classList.toggle("active", isActive);
    });
}

function initMobileNav() {
    const toggle = document.querySelector(".nav__toggle");
    const list = document.querySelector(".nav__list");
    if (!toggle || !list) return;

    toggle.addEventListener("click", () => {
        const isOpen = list.classList.toggle("nav--open");
        toggle.setAttribute("aria-expanded", isOpen);
    });

    list.addEventListener("click", (e) => {
        if (e.target.classList.contains("nav__link")) {
            list.classList.remove("nav--open");
            toggle.setAttribute("aria-expanded", "false");
        }
    });
}
