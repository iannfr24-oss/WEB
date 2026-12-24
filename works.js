document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.getElementById("menuBtn");
    const menuOverlay = document.getElementById("menuOverlay");
    if (!menuBtn || !menuOverlay) return;

    const setOpen = (open) => {
        menuOverlay.classList.toggle("is-open", open);
        menuBtn.setAttribute("aria-expanded", String(open));
    };

    menuBtn.addEventListener(
        "click",
        (e) => {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();

            const isCurrentlyOpen = menuOverlay.classList.contains("is-open");
            const nextOpen = !isCurrentlyOpen;
            setOpen(nextOpen);
        },
        true
    );

    menuOverlay.addEventListener("click", (e) => {
        if (e.target === menuOverlay) {
            setOpen(false);
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && menuOverlay.classList.contains("is-open")) {
            setOpen(false);
        }
    });
});

const pageSlideshows = [
    {
        selector: ".parallax.page1",
        intervalMs: 2000,
        images: [
            "visual page/lzysstxocean.jpg",
            "visual page/lzysstxocean2.jpg",
            "visual page/lzysstxocean3.jpg",
            "visual page/lzysstxocean4.jpg",
        ],
    },
    {
        selector: ".parallax.page2",
        intervalMs: 2000,
        images: [
            "visual page/lzysstxlrssc.jpg",
            "visual page/lzysstxlrssc2.jpg",
            "visual page/lzysstxlrssc3.jpg",
            "visual page/lzysstxlrssc4.jpg",
        ],
    },
    {
        selector: ".parallax.page3",
        intervalMs: 2000,
        images: [
            "visual page/lzysstxnaza.jpg",
            "visual page/lzysstxnaza2.jpg",
            "visual page/lzysstxnaza3.jpg",
            "visual page/lzysstxnaza4.jpg",
        ],
    },
    {
        selector: ".parallax.page4",
        intervalMs: 2000,
        images: [
            "visual page/lzysstxsedotwc.jpg",
            "visual page/lzysstxsedotwc2.jpg",
            "visual page/lzysstxsedotwc3.jpg",
            "visual page/lzysstxsedotwc4.jpg",
        ],
    },
    {
        selector: ".parallax.page5",
        intervalMs: 2000,
        images: [
            "visual page/lzysstxaldi.jpg",
            "visual page/lzysstxaldi2.jpg",
            "visual page/lzysstxaldi3.jpg",
            "visual page/lzysstxaldi4.jpg",
        ],
    },
    {
        selector: ".parallax.page6",
        intervalMs: 2000,
        images: [
            "visual page/cd.jpg",
            "visual page/cd2.jpg",
            "visual page/cd3.jpg",
            "visual page/cd4.jpg",
        ],
    },
    {
        selector: ".parallax.page7",
        intervalMs: 2000,
        images: [
            "visual page/keychain.jpg",
            "visual page/keychain2.jpg",
            "visual page/keychain3.jpg",
            "visual page/keychain4.jpg",
        ],
    },
    {
        selector: ".parallax.page8",
        intervalMs: 2000,
        images: [
            "visual page/bag.jpg",
            "visual page/bag2.jpg",
            "visual page/bag3.jpg",
            "visual page/bag4.jpg",
        ],
    },
];

pageSlideshows.forEach(({ selector, images, intervalMs = 2000 }) => {
    const targetPage = document.querySelector(selector);
    if (!targetPage || !Array.isArray(images) || images.length === 0) return;

    let currentIndex = 0;
    targetPage.style.backgroundImage = `url("${images[currentIndex]}")`;

    setInterval(() => {
        currentIndex = (currentIndex + 1) % images.length;
        targetPage.style.backgroundImage = `url("${images[currentIndex]}")`;
    }, intervalMs);
});