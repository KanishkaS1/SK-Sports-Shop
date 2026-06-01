const cart = {
    items: JSON.parse(localStorage.getItem("sk_cart") || "[]"),
    coupon: null,

    add(product) {
        const existing = this.items.find((i) => i.id === product.id);
        existing ? existing.qty++ : this.items.push({ ...product, qty: 1 });
        this._save();
        this._badge();
        showToast(`"${product.name}" added to cart 🛒`, "success");
    },

    updateQty(id, delta) {
        const item = this.items.find((i) => i.id === id);
        if (!item) return;
        item.qty += delta;
        if (item.qty <= 0) this.items = this.items.filter((i) => i.id !== id);
        this._save();
        this._badge();
    },

    remove(id) {
        this.items = this.items.filter((i) => i.id !== id);
        this._save();
        this._badge();
    },

    get count() {
        return this.items.reduce((sum, i) => sum + i.qty, 0);
    },
    get subtotal() {
        return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
    },
    get discount() {
        return this.coupon ? Math.round((this.subtotal * COUPONS[this.coupon]) / 100) : 0;
    },

    _save() {
        localStorage.setItem("sk_cart", JSON.stringify(this.items));
    },
    _badge() {
        document.querySelectorAll(".cart-count").forEach((el) => (el.textContent = this.count));
    },
};

const wishlist = {
    ids: JSON.parse(localStorage.getItem("sk_wishlist") || "[]"),

    toggle(id) {
        this.ids = this.ids.includes(id) ? this.ids.filter((x) => x !== id) : [...this.ids, id];
        this._save();
        this._badge();
    },

    has(id) {
        return this.ids.includes(id);
    },

    get count() {
        return this.ids.length;
    },
    _save() {
        localStorage.setItem("sk_wishlist", JSON.stringify(this.ids));
    },
    _badge() {
        document.querySelectorAll(".wishlist-count").forEach((el) => (el.textContent = this.count));
    },
};

const recentlyViewed = {
    ids: JSON.parse(localStorage.getItem("sk_recent") || "[]"),

    add(id) {
        this.ids = [id, ...this.ids.filter((x) => x !== id)].slice(0, 8);
        localStorage.setItem("sk_recent", JSON.stringify(this.ids));
    },

    get products() {
        return this.ids.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
    },
};

const orders = {
    list: JSON.parse(localStorage.getItem("sk_orders") || "[]"),

    place(items, total) {
        this.list.unshift({
            id: "ORD" + Date.now(),
            date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
            items: items.map((i) => ({ ...i })),
            total,
        });
        localStorage.setItem("sk_orders", JSON.stringify(this.list));
    },
};
