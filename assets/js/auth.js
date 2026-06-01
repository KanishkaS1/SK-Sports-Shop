const auth = {
    get user() {
        return JSON.parse(localStorage.getItem("sk_user") || "null");
    },
    get isAuthed() {
        return !!this.user;
    },

    signIn(email) {
        const name = email
            .split("@")[0]
            .replace(/[._]/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());
        const user = { email, name, avatar: name.slice(0, 2).toUpperCase() };
        localStorage.setItem("sk_user", JSON.stringify(user));
        this._update();
    },

    signOut() {
        localStorage.removeItem("sk_user");
        this._update();
        location.hash = "home";
        render();
    },

    _update() {
        const user = this.user;
        const isLoggedIn = !!user;

        const signinBtn = document.getElementById("btn-signin");
        const userSlot = document.getElementById("header-user");
        const cartBtn = document.querySelector(".btn--cart");
        const searchBar = document.getElementById("header-search");

        signinBtn.hidden = isLoggedIn;
        userSlot.hidden = !isLoggedIn;
        if (cartBtn) cartBtn.hidden = !isLoggedIn;
        if (searchBar) searchBar.hidden = !isLoggedIn;

        document.querySelectorAll(".nav__item--auth").forEach((li) => (li.hidden = !isLoggedIn));
        document.querySelectorAll(".nav__item--guest").forEach((li) => (li.hidden = isLoggedIn));

        if (isLoggedIn) {
            document.getElementById("header-avatar").textContent = user.avatar;
            document.getElementById("header-username").textContent = user.name;
        }
    },
};

function openSignInModal() {
    const modal = document.getElementById("signin-modal");
    modal.hidden = false;
    document.getElementById("signin-email").focus();
}

function closeSignInModal() {
    document.getElementById("signin-modal").hidden = true;
    document.getElementById("signin-form").reset();
    ["signin-email-error", "signin-password-error"].forEach((id) => {
        document.getElementById(id).textContent = "";
    });
}

function initSignIn() {
    document.getElementById("btn-signin").addEventListener("click", openSignInModal);
    document.getElementById("modal-close").addEventListener("click", closeSignInModal);

    document.getElementById("signin-modal").addEventListener("click", (e) => {
        if (e.target === e.currentTarget) closeSignInModal();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeSignInModal();
    });

    document.getElementById("signin-form").addEventListener("submit", (e) => {
        e.preventDefault();

        const emailInput = document.getElementById("signin-email");
        const passInput = document.getElementById("signin-password");
        const emailErr = document.getElementById("signin-email-error");
        const passErr = document.getElementById("signin-password-error");

        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
        const passValid = passInput.value.length >= 6;

        emailErr.textContent = emailValid ? "" : "Enter a valid email.";
        passErr.textContent = passValid ? "" : "Password must be at least 6 characters.";
        emailInput.closest(".form-group").classList.toggle("has-error", !emailValid);
        passInput.closest(".form-group").classList.toggle("has-error", !passValid);

        if (!emailValid || !passValid) return;

        auth.signIn(emailInput.value.trim());
        closeSignInModal();
        showToast(`Welcome back, ${auth.user.name}! 👋`, "success");
        render();
    });

    document.getElementById("btn-profile")?.addEventListener("click", () => {
        const dropdown = document.getElementById("profile-dropdown");
        const btn = document.getElementById("btn-profile");
        const isOpen = !dropdown.hidden;
        dropdown.hidden = isOpen;
        btn.setAttribute("aria-expanded", !isOpen);
    });

    document.addEventListener("mousedown", (e) => {
        const dropdown = document.getElementById("profile-dropdown");
        const btn = document.getElementById("btn-profile");
        if (!dropdown || dropdown.hidden) return;
        if (!btn.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.hidden = true;
            btn.setAttribute("aria-expanded", "false");
        }
    });

    document.getElementById("btn-signout")?.addEventListener("click", () => auth.signOut());

    document.getElementById("profile-dropdown")?.addEventListener("click", (e) => {
        if (e.target.closest("a")) {
            document.getElementById("profile-dropdown").hidden = true;
            document.getElementById("btn-profile").setAttribute("aria-expanded", "false");
        }
    });
}
