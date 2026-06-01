function showToast(msg, type = "info") {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.className = `toast toast--${type}`;
    void toast.offsetWidth;
    toast.classList.add("toast--show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove("toast--show"), 3000);
}
