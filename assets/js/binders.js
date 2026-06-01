function bindCartActions(container) {
    container.querySelectorAll(".qty-control__btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            cart.updateQty(btn.dataset.id, btn.dataset.action === "inc" ? 1 : -1);
            render();
        });
    });

    container.querySelectorAll(".btn--remove").forEach((btn) => {
        btn.addEventListener("click", () => {
            cart.remove(btn.dataset.id);
            showToast("Item removed.", "info");
            render();
        });
    });
}

function bindCheckout(container) {
    const btn = container.querySelector("#btn-checkout");
    if (!btn) return;

    btn.addEventListener("click", () => {
        if (!cart.items.length) return;
        const total = cart.subtotal - cart.discount + (cart.subtotal > 0 ? 99 : 0);
        orders.place(cart.items, total);
        showToast("Order placed successfully! 🎉", "success");
        cart.items = [];
        cart.coupon = null;
        cart._save();
        cart._badge();
        setTimeout(() => {
            location.hash = "orders";
            render();
        }, 1500);
    });
}

function bindCoupon(container) {
    const btn = container.querySelector("#btn-apply-coupon");
    if (!btn) return;

    btn.addEventListener("click", () => {
        const code = container.querySelector("#coupon-input").value.trim().toUpperCase();
        if (COUPONS[code]) {
            cart.coupon = code;
            showToast(`✅ Coupon "${code}" applied — ${COUPONS[code]}% off!`, "success");
        } else {
            cart.coupon = null;
            showToast("❌ Invalid coupon code.", "error");
        }
        render();
    });
}

function bindProductDetail(container) {
    container.querySelectorAll(".size-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            container.querySelectorAll(".size-btn").forEach((b) => b.classList.remove("size-btn--active"));
            btn.classList.add("size-btn--active");
        });
    });

    const qtyEl = container.querySelector("#pd-qty");
    if (!qtyEl) return;

    let qty = 1;
    container.querySelector("#pd-inc")?.addEventListener("click", () => {
        qty = Math.min(qty + 1, 10);
        qtyEl.textContent = qty;
    });
    container.querySelector("#pd-dec")?.addEventListener("click", () => {
        qty = Math.max(qty - 1, 1);
        qtyEl.textContent = qty;
    });

    container.querySelector(".btn--pd-buy")?.addEventListener("click", () => {
        const id = container.querySelector(".btn--pd-buy").dataset.productId;
        const p = PRODUCTS.find((x) => x.id === id);
        if (!p) return;
        for (let i = 0; i < qty; i++) cart.add({ id: p.id, name: p.name, price: p.price, img: p.img });
    });
}

function bindNewsletter(container) {
    const form = container.querySelector("#newsletter-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = form.querySelector("#nl-email").value.trim();
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showToast("📧 Subscribed! Check your inbox for deals.", "success");
            form.reset();
        } else {
            showToast("Please enter a valid email.", "error");
        }
    });
}

function bindContactForm(container) {
    const form = container.querySelector("#contact-form");
    if (!form) return;

    const rules = {
        "contact-name": { required: true, minLength: 2, label: "Name" },
        "contact-email": { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, label: "Email" },
        "contact-phone": { required: true, pattern: /^[6-9]\d{9}$/, label: "Contact number" },
        "contact-location": { required: true, minLength: 3, label: "Location" },
    };

    function validateField(id) {
        const input = form.querySelector(`#${id}`);
        const group = input?.closest(".form-group");
        const rule = rules[id];
        if (!input || !group || !rule) return true;

        let error = "";
        const value = input.value.trim();
        if (rule.required && !value) error = `${rule.label} is required.`;
        else if (rule.minLength && value.length < rule.minLength)
            error = `${rule.label} must be at least ${rule.minLength} characters.`;
        else if (rule.pattern && !rule.pattern.test(value)) error = `Please enter a valid ${rule.label.toLowerCase()}.`;

        group.querySelector(".error-msg").textContent = error;
        group.classList.toggle("has-error", !!error);
        input.classList.toggle("input--error", !!error);
        return !error;
    }

    Object.keys(rules).forEach((id) => {
        form.querySelector(`#${id}`)?.addEventListener("blur", () => validateField(id));
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const allValid = Object.keys(rules).map(validateField).every(Boolean);
        if (allValid) {
            showToast("Message sent! We'll get back to you soon.", "success");
            form.reset();
        } else {
            showToast("Please fix the errors before submitting.", "error");
        }
    });
}
