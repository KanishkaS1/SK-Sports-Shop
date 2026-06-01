document.addEventListener("DOMContentLoaded", () => {
    cart._badge();
    wishlist._badge();
    initMobileNav();
    initSignIn();
    initSearch();
    auth._update();
    render();

    window.addEventListener("hashchange", render);

    document.getElementById("app").addEventListener("click", (e) => {
        if (e.target.id === "guest-cta") openSignInModal();
    });

    document.getElementById("year").textContent = new Date().getFullYear();
});
