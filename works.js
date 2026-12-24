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
            "lzysstxocean.jpg",
            "lzysstxocean2.jpg",
            "lzysstxocean3.jpg",
            "lzysstxocean4.jpg",
        ],
    },
    {
        selector: ".parallax.page2",
        intervalMs: 2000,
        images: [
            "lzysstxlrssc.jpg",
            "lzysstxlrssc2.jpg",
            "lzysstxlrssc3.jpg",
            "lzysstxlrssc4.jpg",
        ],
    },
    {
        selector: ".parallax.page3",
        intervalMs: 2000,
        images: [
            "lzysstxnaza.jpg",
            "lzysstxnaza2.jpg",
            "lzysstxnaza3.jpg",
            "lzysstxnaza4.jpg",
        ],
    },
    {
        selector: ".parallax.page4",
        intervalMs: 2000,
        images: [
            "lzysstxsedotwc.jpg",
            "lzysstxsedotwc2.jpg",
            "lzysstxsedotwc3.jpg",
            "lzysstxsedotwc4.jpg",
        ],
    },
    {
        selector: ".parallax.page5",
        intervalMs: 2000,
        images: [
            "lzysstxaldi.jpg",
            "lzysstxaldi2.jpg",
            "lzysstxaldi3.jpg",
            "lzysstxaldi4.jpg",
        ],
    },
    {
        selector: ".parallax.page6",
        intervalMs: 2000,
        images: [
            "cd.jpg",
            "cd2.jpg",
            "cd3.jpg",
            "cd4.jpg",
        ],
    },
    {
        selector: ".parallax.page7",
        intervalMs: 2000,
        images: [
            "keychain.jpg",
            "keychain2.jpg",
            "keychain3.jpg",
            "keychain4.jpg",
        ],
    },
    {
        selector: ".parallax.page8",
        intervalMs: 2000,
        images: [
            "bag.jpg",
            "bag2.jpg",
            "bag3.jpg",
            "bag4.jpg",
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
