// =======================================================
// ISI PATH FILE 3D (.glb / .gltf) KAMU DI SINI
// Contoh: "Asset/3D/CD.glb"
// Biarkan "" jika slot belum diisi
// =======================================================
const model3DAssets = [
    "asset/3d/trafficlight.glb", // Slot 1
    "asset/3d/ash.glb", // Slot 2
    "asset/3d/lzysstxocean.glb", // Slot 3
    "asset/3d/lzysstxsedotwc.glb", // Slot 4
    "asset/3d/libst.glb", // Slot 5
    "asset/3d/keychain.glb", // Slot 6
    "asset/3d/building.glb", // Slot 7
    "asset/3d/ufo.glb", // Slot 8
    "asset/3d/naza.glb", // Slot 9
    "asset/3d/dufflebag.glb", // Slot 10
    "", // Slot 11

];

const isMobile = window.innerWidth <= 768;
const activeAssets = model3DAssets
    .map((rawSrc) => (rawSrc || "").trim())
    .filter((src) => src !== "")
    .slice(0, isMobile ? 2 : model3DAssets.length);

const stage = document.getElementById("stage");
const menuBtn = document.getElementById("menuBtn");
const menuOverlay = document.getElementById("menuOverlay");

// Toggle menu tengah
if (menuBtn && menuOverlay) {
    menuBtn.addEventListener("click", () => {
        const isHidden = menuOverlay.hasAttribute("hidden");
        if (isHidden) {
            menuOverlay.removeAttribute("hidden");
        } else {
            menuOverlay.setAttribute("hidden", "");
        }
    });

    menuOverlay.addEventListener("click", (e) => {
        if (e.target === menuOverlay) {
            menuOverlay.setAttribute("hidden", "");
        }
    });
}

function randomRange(min, max) {
    return min + Math.random() * (max - min);
}

// Parallax halus mengikuti posisi mouse
let targetMouseX = 0;
let targetMouseY = 0;
let currentMouseX = 0;
let currentMouseY = 0;

window.addEventListener("pointermove", (e) => {
    targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
    targetMouseY = (e.clientY / window.innerHeight) * 2 - 1;
});

// Membuat semua elemen 3D mengambang dari array model3DAssets
const objects = model3DAssets
    .map((rawSrc, idx) => {
        const src = (rawSrc || "").trim();

        const wrapper = document.createElement("div");
        wrapper.className = "floating-object";

        const size = 500;
        wrapper.style.width = `${size}px`;
        wrapper.style.height = `${size}px`;
        wrapper.style.zIndex = String(Math.round(randomRange(1, 20)));

        const viewer = document.createElement("model-viewer");
        if (src !== "") {
            viewer.setAttribute("src", src);
        }
        const progressBar = document.createElement("div");
        progressBar.setAttribute("slot", "progress-bar");
        progressBar.style.display = "none";
        viewer.appendChild(progressBar);
        viewer.setAttribute("alt", `3D Object ${idx + 1}`);
        viewer.setAttribute("camera-controls", "");
        viewer.setAttribute("disable-zoom", "");
        viewer.setAttribute("auto-rotate", "");
        viewer.setAttribute("rotation-per-second", `${Math.round(randomRange(12, 32))}deg`);
        viewer.setAttribute("interaction-prompt", "none");
        viewer.setAttribute("shadow-intensity", "0.4");

        wrapper.appendChild(viewer);
        stage.appendChild(wrapper);

        // Posisi awal acak di dalam layar
        const startX = randomRange(0, Math.max(20, window.innerWidth - size));
        const startY = randomRange(0, Math.max(20, window.innerHeight - size));

        // Kecepatan melayang pelan & memantul (ubah angka 0.25 / 0.55 jika ingin lebih pelan/cepat)
        const angle = Math.random() * Math.PI * 2;
        const speed = randomRange(0.25, 0.55);

        return {
            wrapper,
            size,
            x: startX,
            y: startY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            depth: randomRange(0.4, 1.1),
        };
    });

// Loop animasi: objek terus melayang & memantul, sementara rotasi 3D tetap bisa di-drag mouse
function animate() {
    currentMouseX += (targetMouseX - currentMouseX) * 0.06;
    currentMouseY += (targetMouseY - currentMouseY) * 0.06;

    const w = window.innerWidth;
    const h = window.innerHeight;

    for (const obj of objects) {
        obj.x += obj.vx;
        obj.y += obj.vy;

        // Pantul di tepi layar
        if (obj.x <= -obj.size * 0.25 && obj.vx < 0) obj.vx *= -1;
        if (obj.x >= w - obj.size * 0.75 && obj.vx > 0) obj.vx *= -1;
        if (obj.y <= -obj.size * 0.25 && obj.vy < 0) obj.vy *= -1;
        if (obj.y >= h - obj.size * 0.75 && obj.vy > 0) obj.vy *= -1;

        const parallaxX = -currentMouseX * 28 * obj.depth;
        const parallaxY = -currentMouseY * 22 * obj.depth;

        obj.wrapper.style.transform = `translate3d(${(obj.x + parallaxX).toFixed(2)}px, ${(obj.y + parallaxY).toFixed(2)}px, 0)`;
    }

    requestAnimationFrame(animate);
}

animate();