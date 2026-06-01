function heroSliderHTML(greeting) {
    return `
    <section class="hero" aria-label="Hero banner">
      <div class="slider">
        <div class="slider__track">
          <img src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=1400&h=580&fit=crop&q=80" alt="Nike sports shoes" width="1400" height="580" loading="eager">
          <img src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=1400&h=580&fit=crop&q=80" alt="Athlete training" width="1400" height="580" loading="lazy">
          <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1400&h=580&fit=crop&q=80" alt="Premium headphones" width="1400" height="580" loading="lazy">
          <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1400&h=580&fit=crop&q=80" alt="Sports gear" width="1400" height="580" loading="lazy">
        </div>
      </div>
      <div class="hero__overlay">
        <p class="hero__greeting">${greeting}</p>
        <h1 class="hero__headline">Gear Up.<br>Play Hard.</h1>
        <p class="hero__sub">Premium sports products delivered to your door.</p>
        <div class="hero__ctas">
          <a href="#products" class="btn--hero-primary">Shop Now</a>
          <a href="#deals"    class="btn--hero-secondary">View Deals</a>
        </div>
      </div>
    </section>`;
}

function dealCardHTML(p) {
    const wished = wishlist.has(p.id);
    return `
    <article class="product-card" data-product-id="${p.id}">
      <div class="product-card__badge">${p.badge}</div>
      <a href="#product/${p.id}" class="product-card__img-link" aria-label="View ${p.name}">
        <img src="${p.img}" alt="${p.name}" class="product-card__img" width="300" height="270" loading="lazy">
      </a>
      <button class="btn--heart ${wished ? "btn--heart--active" : ""}" data-id="${p.id}"
        aria-label="Wishlist" aria-pressed="${wished}">♥</button>
      ${starsHTML(RATINGS[p.id] || 4.0)}
      <h3 class="product-card__name">${p.name}</h3>
      <p class="product-card__desc">${p.desc}</p>
      <p class="product-card__label">${p.label}</p>
      <p class="product-card__price">${fmt(p.price)}</p>
      <button class="btn--buy" aria-label="Add ${p.name} to cart">Buy Now</button>
    </article>`;
}

function viewHome() {
    const user = auth.user;
    const dealProducts = DEALS.map((d) => ({ ...PRODUCTS.find((p) => p.id === d.id), ...d }));
    const recentItems = recentlyViewed.products;

    return `
    ${heroSliderHTML(`Welcome back, ${user.name.split(" ")[0]} 👋`)}

    <div class="promo-strip" aria-label="Promotions">
      <span>🚚 Free delivery on orders above ₹999</span>
      <span>🔄 Easy 30-day returns</span>
      <span>🔒 Secure payments</span>
      <span>⭐ 10,000+ happy customers</span>
    </div>

    <section class="categories" aria-labelledby="cat-title">
      <h2 id="cat-title" class="section-title">Shop by Category</h2>
      <div class="categories__grid">
        ${CATEGORIES.map(
            (c) => `
          <article class="category-card" role="button" tabindex="0" data-category="${c.slug}" aria-label="Browse ${c.name}">
            <img src="${c.img}" alt="${c.name}" class="category-card__img" width="300" height="230" loading="lazy">
            <h3 class="category-card__name">${c.name}</h3>
          </article>`,
        ).join("")}
      </div>
    </section>

    <section class="deals-banner" aria-labelledby="deals-title">
      <div class="deals-banner__inner">
        <div class="deals-banner__text">
          <span class="deals-banner__tag">🔥 Hot Deals</span>
          <h2 id="deals-title">Up to 30% Off<br>This Weekend</h2>
          <p>Limited stock. Don't miss out on our best prices of the season.</p>
          <a href="#deals" class="btn--view-all">Grab the Deal →</a>
        </div>
        <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=380&fit=crop&q=80" alt="Deal products" width="600" height="380" loading="lazy" class="deals-banner__img">
      </div>
    </section>

    <section class="products" aria-labelledby="feat-title">
      <h2 id="feat-title" class="section-title">Featured Products</h2>
      <div class="products__grid" id="featured-grid">
        ${PRODUCTS.slice(0, 5).map(productCardHTML).join("")}
      </div>
      <div style="text-align:center;margin-top:40px;">
        <a href="#products" class="btn--view-all">View All Products →</a>
      </div>
    </section>

    ${
        recentItems.length
            ? `
    <section class="recently-viewed" aria-labelledby="rv-title">
      <h2 id="rv-title" class="section-title">Recently Viewed</h2>
      <div class="recently-viewed__track">
        ${recentItems.map(productCardHTML).join("")}
      </div>
    </section>`
            : ""
    }

    <section class="newsletter" aria-labelledby="nl-title">
      <div class="newsletter__inner">
        <div>
          <h2 id="nl-title">Get Exclusive Deals in Your Inbox</h2>
          <p>Subscribe and save up to 20% on your first order.</p>
        </div>
        <form class="newsletter__form" id="newsletter-form" novalidate>
          <input type="email" id="nl-email" placeholder="Enter your email" aria-label="Email for newsletter" required>
          <button type="submit" class="btn--nl-submit">Subscribe</button>
        </form>
      </div>
    </section>

    <section class="products" aria-labelledby="deal-title" style="padding-top:0">
      <h2 id="deal-title" class="section-title">Deal of the Day</h2>
      <div class="products__grid" id="deals-grid">
        ${dealProducts.map(dealCardHTML).join("")}
      </div>
    </section>

    <section class="trust" aria-label="Why shop with us">
      <div class="trust__grid">
        <div class="trust__item"><span class="trust__icon">🚚</span><strong>Free Delivery</strong><p>On orders above ₹999</p></div>
        <div class="trust__item"><span class="trust__icon">↩️</span><strong>Easy Returns</strong><p>30-day hassle-free returns</p></div>
        <div class="trust__item"><span class="trust__icon">🔒</span><strong>Secure Payment</strong><p>100% safe transactions</p></div>
        <div class="trust__item"><span class="trust__icon">🏆</span><strong>Top Brands</strong><p>Nike, Adidas, Puma & more</p></div>
        <div class="trust__item"><span class="trust__icon">🎧</span><strong>24/7 Support</strong><p>Always here to help</p></div>
      </div>
    </section>`;
}

/** Returns the home page HTML for a guest (unauthenticated) user. */
function viewHomeGuest() {
    return `
    <section id="hero" aria-label="Featured products slideshow">
      <div class="slider">
        <div class="slider__track">
          <img src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=1400&h=580&fit=crop&q=80" alt="Nike sports shoes" width="1400" height="580" loading="eager">
          <img src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=1400&h=580&fit=crop&q=80" alt="Athlete training" width="1400" height="580" loading="lazy">
          <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1400&h=580&fit=crop&q=80" alt="Premium headphones" width="1400" height="580" loading="lazy">
        </div>
      </div>
    </section>
    <section class="about" aria-labelledby="about-preview-title">
      <h2 id="about-preview-title" class="section-title">Welcome to SK Sports Shop</h2>
      <div class="about__row">
        <div class="about__image">
          <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1040&h=680&fit=crop&q=80" alt="Sports shop" width="520" height="340" loading="lazy">
        </div>
        <div class="about__text">
          <p>Premium sports products, branded shoes, watches, accessories and sports equipment — all in one place. Sign in to browse our full catalogue and start shopping.</p>
          <div style="margin-top:32px;">
            <button class="btn--view-all" id="guest-cta">Sign In to Shop →</button>
          </div>
        </div>
      </div>
    </section>`;
}

/** Returns the about page HTML. */
function viewAbout() {
    return `
    <section class="about" aria-labelledby="about-title">
      <h2 id="about-title" class="section-title">About Us</h2>
      <div class="about__row">
        <div class="about__image">
          <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1040&h=680&fit=crop&q=80" alt="Sports shop interior" width="520" height="340" loading="lazy">
        </div>
        <div class="about__text">
          <p>Welcome to SK Sports Shop. We provide premium sports products, stylish collections, branded shoes,
          watches, accessories and sports equipment with affordable prices and fast delivery. Our shop focuses
          on quality, customer satisfaction and modern sports fashion for all age groups.</p>
        </div>
      </div>
      <div class="about__row about__row--reverse">
        <div class="about__image">
          <img src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=1040&h=680&fit=crop&q=80" alt="Athletes using sports equipment" width="520" height="340" loading="lazy">
        </div>
        <div class="about__text">
          <p>SK Sports Shop offers premium quality products with professional service and latest trending
          collections. We always ensure customer satisfaction, secure shopping and fast delivery experience
          with modern ecommerce support.</p>
        </div>
      </div>
    </section>`;
}

function viewProducts() {
    return `
    <section class="products" aria-labelledby="products-title">
      <div class="products__header">
        <h2 id="products-title" class="section-title" style="margin-bottom:0">All Products</h2>
        <div class="products__filters" role="group" aria-label="Filter by category">
          <button class="filter-btn filter-btn--active" data-filter="all">All</button>
          ${CATEGORIES.map((c) => `<button class="filter-btn" data-filter="${c.slug}">${c.name}</button>`).join("")}
        </div>
      </div>
      <div class="products__grid" id="products-grid">
        ${PRODUCTS.map(productCardHTML).join("")}
      </div>
    </section>`;
}

function viewCategory(slug) {
    const cat = CATEGORIES.find((c) => c.slug === slug);
    const filtered = PRODUCTS.filter((p) => p.category === slug);
    const title = cat ? cat.name : "Products";

    return `
    <section class="products" aria-labelledby="cat-page-title">
      <div class="products__header">
        <div class="breadcrumb">
          <a href="#home" class="breadcrumb__link">Home</a>
          <span class="breadcrumb__sep">›</span>
          <span>${title}</span>
        </div>
        <h2 id="cat-page-title" class="section-title" style="margin-bottom:0">${title}</h2>
        <p class="products__count">${filtered.length} product${filtered.length !== 1 ? "s" : ""} found</p>
      </div>
      <div class="products__grid" id="products-grid">
        ${
            filtered.length
                ? filtered.map(productCardHTML).join("")
                : `<div class="no-products">No products found in this category.</div>`
        }
      </div>
    </section>`;
}

function viewDeals() {
    const dealProducts = DEALS.map((d) => ({ ...PRODUCTS.find((p) => p.id === d.id), ...d }));
    return `
    <section class="products" aria-labelledby="deals-page-title">
      <div class="products__header">
        <h2 id="deals-page-title" class="section-title">Today's Deals 🔥</h2>
      </div>
      <div class="products__grid" id="deals-grid">
        ${dealProducts.map(dealCardHTML).join("")}
      </div>
    </section>`;
}

function viewCart() {
    const subtotal = cart.subtotal;
    const discount = cart.discount;
    const delivery = subtotal > 0 ? 99 : 0;
    const total = subtotal - discount + delivery;

    const itemsHTML =
        cart.items.length === 0
            ? `<div class="cart-empty">
        <div class="cart-empty__icon">🛒</div>
        <p>Your cart is empty.</p>
        <a href="#products" class="btn--continue">Continue Shopping</a>
       </div>`
            : `<div class="cart-items">
        ${cart.items
            .map(
                (item) => `
          <div class="cart-item" data-id="${item.id}">
            <img src="${item.img}" alt="${item.name}" class="cart-item__img" width="100" height="100">
            <div class="cart-item__info">
              <span class="cart-item__name">${item.name}</span>
              <span class="cart-item__price">${fmt(item.price)}</span>
            </div>
            <div class="cart-item__actions">
              <div class="qty-control">
                <button class="qty-control__btn" data-action="dec" data-id="${item.id}" aria-label="Decrease">−</button>
                <span class="qty-control__val">${item.qty}</span>
                <button class="qty-control__btn" data-action="inc" data-id="${item.id}" aria-label="Increase">+</button>
              </div>
              <span class="cart-item__line-total">${fmt(item.price * item.qty)}</span>
              <button class="btn--remove" data-id="${item.id}">✕ Remove</button>
            </div>
          </div>`,
            )
            .join("")}
       </div>`;

    return `
    <section class="cart-page" aria-labelledby="cart-title">
      <h2 id="cart-title" class="cart-page__title">Your Cart
        <span class="cart-page__count">(${cart.count} item${cart.count !== 1 ? "s" : ""})</span>
      </h2>
      <div class="cart-page__layout">
        <div id="cart-items-container">${itemsHTML}</div>
        <aside class="cart-summary" aria-label="Order summary">
          <h3 class="cart-summary__title">Order Summary</h3>
          <div class="cart-summary__row"><span>Subtotal</span><span>${fmt(subtotal)}</span></div>
          ${discount > 0 ? `<div class="cart-summary__row cart-summary__row--discount"><span>Discount (${cart.coupon})</span><span>−${fmt(discount)}</span></div>` : ""}
          <div class="cart-summary__row"><span>Delivery</span><span>${delivery === 0 ? "Free" : fmt(delivery)}</span></div>
          <div class="cart-summary__row cart-summary__row--total">
            <span>Total</span><span>${fmt(total)}</span>
          </div>
          <div class="coupon-row">
            <input type="text" id="coupon-input" class="coupon-input" placeholder="Coupon code" value="${cart.coupon || ""}" aria-label="Coupon code">
            <button class="btn--coupon" id="btn-apply-coupon">Apply</button>
          </div>
          ${cart.coupon ? `<p class="coupon-success">✅ Coupon applied: ${COUPONS[cart.coupon]}% off</p>` : ""}
          <button class="btn--checkout" id="btn-checkout" ${cart.items.length === 0 ? "disabled" : ""}>
            Proceed to Checkout
          </button>
          <a href="#products" class="btn--continue" style="display:block;text-align:center;margin-top:14px;">
            ← Continue Shopping
          </a>
        </aside>
      </div>
    </section>`;
}

function viewProduct(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) {
        return `<div class="cart-empty"><p>Product not found.</p><a href="#products" class="btn--continue">Back to Products</a></div>`;
    }

    recentlyViewed.add(id);
    const sizes = SIZES[p.category] || ["One Size"];
    const wished = wishlist.has(id);
    const catName = CATEGORIES.find((c) => c.slug === p.category)?.name;

    return `
    <section class="product-detail" aria-labelledby="pd-title">
      <div class="breadcrumb" style="padding:0 var(--section-px);margin-bottom:24px">
        <a href="#home" class="breadcrumb__link">Home</a>
        <span class="breadcrumb__sep">›</span>
        <a href="#category/${p.category}" class="breadcrumb__link">${catName}</a>
        <span class="breadcrumb__sep">›</span>
        <span>${p.name}</span>
      </div>
      <div class="product-detail__layout">
        <div class="product-detail__img-wrap">
          <img src="${p.img.replace("w=600&h=540", "w=800&h=700")}" alt="${p.name}" class="product-detail__img" width="800" height="700" loading="eager">
          <button class="btn--heart btn--heart--lg ${wished ? "btn--heart--active" : ""}" data-id="${p.id}"
            aria-label="${wished ? "Remove from" : "Add to"} wishlist" aria-pressed="${wished}">♥</button>
        </div>
        <div class="product-detail__info">
          <h1 id="pd-title" class="product-detail__name">${p.name}</h1>
          ${starsHTML(RATINGS[p.id] || 4.0)}
          <p class="product-detail__price">${fmt(p.price)}</p>
          <p class="product-detail__desc">${p.desc}. Premium quality product from SK Sports Shop. Designed for performance and style.</p>
          <div class="product-detail__sizes">
            <p class="product-detail__label">Select Size</p>
            <div class="size-options">
              ${sizes.map((s, i) => `<button class="size-btn ${i === 0 ? "size-btn--active" : ""}" data-size="${s}">${s}</button>`).join("")}
            </div>
          </div>
          <div class="product-detail__qty">
            <p class="product-detail__label">Quantity</p>
            <div class="qty-control">
              <button class="qty-control__btn" id="pd-dec" aria-label="Decrease">−</button>
              <span class="qty-control__val" id="pd-qty">1</span>
              <button class="qty-control__btn" id="pd-inc" aria-label="Increase">+</button>
            </div>
          </div>
          <button class="btn--buy btn--pd-buy" data-product-id="${p.id}" aria-label="Add ${p.name} to cart">Add to Cart</button>
        </div>
      </div>
    </section>`;
}

function viewWishlist() {
    const items = wishlist.ids.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
    return `
    <section class="products" aria-labelledby="wl-title">
      <h2 id="wl-title" class="section-title">❤️ My Wishlist</h2>
      ${
          items.length
              ? `<div class="products__grid">${items.map(productCardHTML).join("")}</div>`
              : `<div class="cart-empty">
            <div class="cart-empty__icon">❤️</div>
            <p>Your wishlist is empty.</p>
            <a href="#products" class="btn--continue">Browse Products</a>
           </div>`
      }
    </section>`;
}

function viewOrders() {
    return `
    <section class="orders-page" aria-labelledby="ord-title">
      <h2 id="ord-title" class="section-title">📦 Order History</h2>
      ${
          orders.list.length === 0
              ? `<div class="cart-empty">
            <div class="cart-empty__icon">📦</div>
            <p>No orders yet.</p>
            <a href="#products" class="btn--continue">Start Shopping</a>
           </div>`
              : orders.list
                    .map(
                        (o) => `
          <div class="order-card">
            <div class="order-card__header">
              <span class="order-card__id">${o.id}</span>
              <span class="order-card__date">${o.date}</span>
              <span class="order-card__status">Delivered ✅</span>
              <span class="order-card__total">${fmt(o.total)}</span>
            </div>
            <div class="order-card__items">
              ${o.items
                  .map(
                      (i) => `
                <div class="order-card__item">
                  <img src="${i.img}" alt="${i.name}" width="60" height="60">
                  <span>${i.name}</span>
                  <span>x${i.qty}</span>
                  <span>${fmt(i.price * i.qty)}</span>
                </div>`,
                  )
                  .join("")}
            </div>
          </div>`,
                    )
                    .join("")
      }
    </section>`;
}

function viewContact() {
    return `
    <section class="contact" aria-labelledby="contact-title">
      <div class="contact__box">
        <h2 id="contact-title" class="contact__title">Contact Us</h2>
        <form class="contact__form" id="contact-form" novalidate>
          <div class="form-group">
            <label for="contact-name">Name</label>
            <input type="text" id="contact-name" name="name" placeholder="Enter your name" autocomplete="name" required aria-required="true" aria-describedby="contact-name-error">
            <span class="error-msg" id="contact-name-error" role="alert"></span>
          </div>
          <div class="form-group">
            <label for="contact-email">Email</label>
            <input type="email" id="contact-email" name="email" placeholder="Enter your email" autocomplete="email" required aria-required="true" aria-describedby="contact-email-error">
            <span class="error-msg" id="contact-email-error" role="alert"></span>
          </div>
          <div class="form-group">
            <label for="contact-phone">Contact Number</label>
            <input type="tel" id="contact-phone" name="phone" placeholder="10-digit mobile number" autocomplete="tel" required maxlength="10" pattern="[6-9][0-9]{9}" aria-describedby="contact-phone-error">
            <span class="error-msg" id="contact-phone-error" role="alert"></span>
          </div>
          <div class="form-group">
            <label for="contact-location">Location</label>
            <input type="text" id="contact-location" name="location" placeholder="Enter your location" autocomplete="address-level2" required aria-describedby="contact-location-error">
            <span class="error-msg" id="contact-location-error" role="alert"></span>
          </div>
          <button type="submit" class="btn--submit">Submit</button>
        </form>
      </div>
    </section>`;
}
