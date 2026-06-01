const GUARDED_ROUTES = ["products", "category", "cart", "deals", "wishlist", "product", "orders"];

function getRoute() {
    const hash = location.hash.slice(1) || "home";
    if (hash.startsWith("category/")) return { view: "category", slug: hash.split("/")[1] };
    if (hash.startsWith("product/")) return { view: "product", id: hash.split("/")[1] };
    return { view: hash };
}

function render() {
    const app = document.getElementById("app");
    const route = getRoute();

    if (GUARDED_ROUTES.includes(route.view) && !auth.isAuthed) {
        openSignInModal();
        location.hash = "home";
        return;
    }

    const viewMap = {
        home: () => (auth.isAuthed ? viewHome() : viewHomeGuest()),
        about: viewAbout,
        products: viewProducts,
        category: () => viewCategory(route.slug),
        cart: viewCart,
        contact: viewContact,
        deals: viewDeals,
        wishlist: viewWishlist,
        product: () => viewProduct(route.id),
        orders: viewOrders,
    };

    const viewFn = viewMap[route.view] ?? viewMap.home;
    app.innerHTML = viewFn();
    window.scrollTo({ top: 0, behavior: "smooth" });

    bindBuyButtons(app);
    bindHeartButtons(app);
    bindCategoryCards(app);
    bindProductFilters(app);
    bindCartActions(app);
    bindContactForm(app);
    bindCheckout(app);
    bindCoupon(app);
    bindProductDetail(app);
    bindNewsletter(app);
    updateActiveNav(route.view);
}
