function initSearch() {
    const input = document.getElementById("search-input");
    const dropdown = document.getElementById("search-dropdown");
    if (!input || !dropdown) return;

    function closeDropdown() {
        dropdown.hidden = true;
        input.setAttribute("aria-expanded", "false");
    }

    input.addEventListener("input", () => {
        const query = input.value.trim().toLowerCase();
        if (!query) {
            closeDropdown();
            return;
        }

        const results = PRODUCTS.filter(
            (p) =>
                p.name.toLowerCase().includes(query) ||
                p.desc.toLowerCase().includes(query) ||
                p.category.includes(query),
        ).slice(0, 6);

        if (!results.length) {
            closeDropdown();
            return;
        }

        dropdown.innerHTML = results
            .map(
                (p) => `
      <a href="#product/${p.id}" class="search-result" data-id="${p.id}">
        <img src="${p.img.replace("w=600&h=540", "w=60&h=60")}" alt="${p.name}" width="40" height="40">
        <span class="search-result__name">${p.name}</span>
        <span class="search-result__price">${fmt(p.price)}</span>
      </a>`,
            )
            .join("");

        dropdown.hidden = false;
        input.setAttribute("aria-expanded", "true");
    });

    dropdown.addEventListener("click", () => {
        input.value = "";
        closeDropdown();
    });

    document.addEventListener("click", (e) => {
        if (!input.contains(e.target) && !dropdown.contains(e.target)) closeDropdown();
    });

    input.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            input.value = "";
            closeDropdown();
        }
    });
}
