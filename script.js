document.addEventListener("DOMContentLoaded", () => {
    const burger  = document.getElementById("burger");
    const menu    = document.getElementById("nav-menu");
    if (!burger || !menu) return;

    burger.addEventListener("click", () => {
        const open = menu.classList.toggle("is-open");
        burger.setAttribute("aria-expanded", open);
        const icon = burger.querySelector("i");
        if (icon) icon.className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    });

    // Close on link click
    menu.querySelectorAll("a").forEach(a => {
        a.addEventListener("click", () => {
            menu.classList.remove("is-open");
            burger.setAttribute("aria-expanded", "false");
            const icon = burger.querySelector("i");
            if (icon) icon.className = "fa-solid fa-bars";
        });
    });

    // Close on outside click
    document.addEventListener("click", e => {
        if (!burger.contains(e.target) && !menu.contains(e.target)) {
            menu.classList.remove("is-open");
            burger.setAttribute("aria-expanded", "false");
            const icon = burger.querySelector("i");
            if (icon) icon.className = "fa-solid fa-bars";
        }
    });
});
