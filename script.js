// ==========================================
// 1. SCALABLE PHOTO GALLERY & MUSIC CONFIG
// ==========================================
// Apne 'data' folder mein rakhi song file ka exact naam yahan likhein:
const SONG_FILE_PATH = "data/music.mpeg";

// Apne 'data' folder mein rakhi photos ke exact naam aur captions:
const memoriesData = [
    { file: "1.jpg", caption: "Hamari pahali photo jo hamne saath me li, jaha se hamari kahani suru hui ❤️" },
    { file: "2.jpg", caption: "Yaad hai tumhe ye 1st jan 2026 jab maine tumhe finally rose dekar propose kiya tha. 🌹" },
    { file: "3.jpg", caption: "First time jab tum sabake samane mere god me baith kar photo li thi. 🥰" },
    { file: "4.jpg", caption: "ise kaise bhool sakti ho ye to un sabase khas palo me se hai jo kabhi bhi nahi bhool sakta hamara pahala holi 🔫" },
    { file: "5.jpg", caption: "Hamara pahala trip jab mai apane room se pahali baar tumhare saath kahi bahar nikala tha 🚗" },
    { file: "6.jpg", caption: "Jab ham pahali baar restourent me gaye the 🍽️" },
    { file: "7.jpg", caption: "Yaad hai sab ham ghar se wapas aaye the aur college me dandiya festival hone ko tha just usake pahale ka ye photo 📸" },
    { file: "8.jpg", caption: "Most loveable picture dandiya time jab hamane liya tha. How beautiful are we looking 🥰🤗" },
    { file: "9.jpg", caption: "Tum yaha kitana khubsurat dikh rahi thi maine tumhari is photo par tarif ki thi 😘🥰" },
    { file: "10.jpg", caption: "Dandiya night ka vo seen jab tumne mujhe aisa karne ko kaha aur mai sharma gaya tha ❤️🤗" },
    { file: "11.jpg", caption: "And finally our most recent picture jab ham fresher me enjoy kar rahe the, How beautiful are we looking na ❤️🥰" }
];

// ==========================================
// 2. IMPROVED BACKGROUND MUSIC ENGINE
// ==========================================
let bgAudio = new Audio(SONG_FILE_PATH);
bgAudio.loop = true;
bgAudio.volume = 0.85; // 85% pleasant volume
let isPlaying = false;

function updateMusicButton(playing) {
    const musicBtn = document.getElementById("music-toggle");
    const musicIcon = document.getElementById("music-icon");
    const musicText = document.getElementById("music-text");

    if (!musicBtn) return;

    if (playing) {
        musicBtn.classList.add("playing");
        musicIcon.innerText = "🎵";
        musicText.innerText = "Pause Music";
    } else {
        musicBtn.classList.remove("playing");
        musicIcon.innerText = "🔇";
        musicText.innerText = "Play Music";
    }
}

function playMusic() {
    bgAudio.play().then(() => {
        isPlaying = true;
        updateMusicButton(true);
    }).catch((err) => {
        console.error("Music play error:", err);
        // Agar 'data/song.mp3' nahi mili toh alternate formats try karein
        tryAlternateAudio();
    });
}

function tryAlternateAudio() {
    const fallbackPaths = [
        "data/song.mp3.mp3",
        "data/song.m4a",
        "data/song.wav",
        "song.mp3"
    ];
    
    let tried = 0;
    function tryNext() {
        if (tried >= fallbackPaths.length) {
            alert("Music file nahi mili! Kripya check karein ki 'data' folder ke andar aapke gaane ka naam 'song.mp3' hi hai.");
            return;
        }
        bgAudio.src = fallbackPaths[tried++];
        bgAudio.play().then(() => {
            isPlaying = true;
            updateMusicButton(true);
        }).catch(() => {
            tryNext();
        });
    }
    tryNext();
}

function pauseMusic() {
    bgAudio.pause();
    isPlaying = false;
    updateMusicButton(false);
}

function toggleMusic() {
    if (isPlaying) {
        pauseMusic();
    } else {
        playMusic();
    }
}

// Page 1 ke "Open Your Letter" button par click karne par music start + Page 2 open
function startExperience() {
    playMusic();
    showPage("page2");
}

// ==========================================
// 3. LOAD UNCROPPED SCALABLE GALLERY
// ==========================================
function loadGallery() {
    const galleryGrid = document.getElementById("gallery-grid");
    if (!galleryGrid) return;

    galleryGrid.innerHTML = "";

    memoriesData.forEach((item, index) => {
        const frame = document.createElement("div");
        frame.className = "photo-frame";

        const imgPath = `data/${item.file}`;

        frame.innerHTML = `
            <img src="${imgPath}" alt="Lavakush & Priya ${index + 1}" loading="lazy">
            <p class="photo-caption">${item.caption}</p>
        `;

        frame.onclick = () => openLightbox(imgPath, item.caption);
        galleryGrid.appendChild(frame);
    });
}

// ==========================================
// 4. MULTI-PAGE NAVIGATION
// ==========================================
function showPage(pageId, btnElement = null) {
    const pages = document.querySelectorAll(".page");
    pages.forEach(page => page.classList.remove("active"));

    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add("active");
    }

    const navButtons = document.querySelectorAll(".nav-btn");
    navButtons.forEach(btn => btn.classList.remove("active"));

    if (btnElement) {
        btnElement.classList.add("active");
    } else {
        navButtons.forEach(btn => {
            if (btn.getAttribute("onclick") && btn.getAttribute("onclick").includes(pageId)) {
                btn.classList.add("active");
            }
        });
    }

    createHeartBurst(8);
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==========================================
// 5. TWINKLING STARS & FLOATING HEARTS
// ==========================================
function createStars() {
    const starsContainer = document.getElementById("stars-container");
    if (!starsContainer) return;
    
    const starCount = 140;
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement("div");
        star.className = "star";

        const size = Math.random() * 3 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.setProperty("--duration", `${Math.random() * 3 + 2}s`);

        starsContainer.appendChild(star);
    }
}

function spawnFloatingHeart() {
    const heartsContainer = document.getElementById("hearts-container");
    if (!heartsContainer) return;

    const heart = document.createElement("div");
    heart.className = "floating-heart";

    const symbols = ["❤️", "💖", "💕", "✨", "💗", "🥂"];
    heart.innerText = symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.fontSize = `${Math.random() * 16 + 14}px`;
    const duration = Math.random() * 4 + 4;
    heart.style.animationDuration = `${duration}s`;

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

function createHeartBurst(count) {
    for (let i = 0; i < count; i++) {
        setTimeout(spawnFloatingHeart, i * 110);
    }
}

// ==========================================
// 6. SURPRISE GIFT BOX (PAGE 5)
// ==========================================
function openSurprise() {
    const giftBox = document.getElementById("giftBox");
    const instruction = document.getElementById("gift-instruction");
    const surpriseMessage = document.getElementById("surprise-message");

    giftBox.classList.add("hidden");
    instruction.classList.add("hidden");
    surpriseMessage.classList.remove("hidden");

    triggerLoveShower();
}

function triggerLoveShower() {
    createHeartBurst(30);
}

// ==========================================
// 7. FULLSCREEN LIGHTBOX MODAL
// ==========================================
function openLightbox(imgSrc, captionText) {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");

    lightboxImg.src = imgSrc;
    lightboxCaption.innerText = captionText;
    lightbox.classList.remove("hidden");
}

function closeLightbox() {
    document.getElementById("lightbox").classList.add("hidden");
}

// ==========================================
// 8. INITIALIZE ON PAGE LOAD
// ==========================================
window.addEventListener("DOMContentLoaded", () => {
    createStars();
    loadGallery();
    setInterval(spawnFloatingHeart, 850);
});
