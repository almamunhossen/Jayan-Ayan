/* =========================
   1. Image data arrays
   ========================= */
const savedLanguage = localStorage.getItem("site-language");
let currentLanguage = savedLanguage === "en" ? "en" : "bn";

const heroImages = [
    {
        src: "./images/jayan-ayna-hero-1.jpg",
        alt: "জায়ান ও আয়ানের সুপারহিরো ওয়েবসাইটের বিশেষ পোস্টার",
        altEn: "Jayan and Ayan superhero website poster"
    },
    {
        src: "./images/jayan-ayna-hero.jpg",
        alt: "জায়ান ও আয়ান ড্রাগন বল সুপারহিরো পোস্টারে",
        altEn: "Jayan and Ayan Dragon Ball superhero poster"
    },
    {
        src: "./images/herro-poto/jayan-ayan-h.jpg",
        alt: "জায়ান ও আয়ানের নতুন সুপারহিরো পোস্টার",
        altEn: "Jayan and Ayan new superhero poster"
    }
];

const galleryImages = [
    {
        src: "./images/gallery/jayan-Islamic.jpg",
        alt: "জায়ান ও আয়ানের ইসলামিক শক্তি ছবি",
        altEn: "Jayan and Ayan Islamic strength photo",
        title: "জায়ান হোসেন",
        titleEn: "Jayan Hosen",
        description: "ইসলামিক শক্তি",
        descriptionEn: "Islamic strength"
    },
    {
        src: "./images/gallery/ayan-Islamic.jpg",
        alt: "আয়ান ও জায়ানের ইসলামিক শক্তি ছবি",
        altEn: "Ayan and Jayan Islamic strength photo",
        title: "আয়ান হোসেন",
        titleEn: "Ayan Hosen",
        description: "ইসলামিক শক্তি",
        descriptionEn: "Islamic strength"
    },
    {
        src: "./images/gallery/ayat.png",
        alt: "আয়াত অ্যাকশন ছবি",
        altEn: "Jayan and Ayan action photo",
        title: "আয়াত হোসেন",
        titleEn: "Ayat Hossen",
        description: "সাহসী ছোট বোন",
        descriptionEn: "Brave Little Sister"
    },
       {
        src: "./images/gallery/napiz.png",
        alt: "নাফিজ অ্যাকশন ছবি",
        altEn: "Jayan and Ayan action photo",
        title: "নাফিজ হোসেন",
        titleEn: "Napiz",
        description: "অ্যাকশন নাফিজ মামা",
        descriptionEn: "Action Napiz Uncle"
    },
    {
        src: "./images/gallery/acton-jayan-ayan.png",
        alt: "জায়ান ও আয়ানের অ্যাকশন ছবি",
        altEn: "Jayan and Ayan action photo",
        title: "জায়ান আয়ান",
        titleEn: "Jayan Ayan",
        description: "সাহসী সুপারহিরো",
        descriptionEn: "Brave superheroes"
    },
    {
        src: "./images/gallery/Brothers in Traditional Islamic Attire.png",
        alt: "জায়ান ও আয়ান ঐতিহ্যবাহী ইসলামিক পোশাকে",
        altEn: "Jayan and Ayan in traditional Islamic attire",
        title: "জায়ান আয়ান",
        titleEn: "Jayan Ayan",
        description: "ইসলামিক সুপারহিরো",
        descriptionEn: "Islamic superheroes"
    },
    {
        src: "./images/jayan-a.png",
        alt: "জায়ান ও আয়ানের সুপারহিরো ছবি",
        altEn: "Jayan and Ayan superhero photo",
        title: "জায়ান আয়ান",
        titleEn: "Jayan Ayan",
        description: "সুপারহিরো",
        descriptionEn: "Superheroes"
    },
    {
        src: "./images/carousel-img/jayan-ayan-1.jpg",
        alt: "জায়ান ও আয়ানের আগুন ও বিদ্যুতের ছবি",
        altEn: "Jayan and Ayan fire and lightning photo",
        title: "আগুন ও বিদ্যুৎ",
        titleEn: "Fire and Lightning",
        description: "দুই ভাইয়ের শক্তি",
        descriptionEn: "The strength of two brothers"
    },
    {
        src: "./images/carousel-img/jayan-ayan-1.png",
        alt: "জায়ান ও আয়ানের মুষ্টি শক্তি ছবি",
        altEn: "Jayan and Ayan fist-power photo",
        title: "মুষ্টি শক্তি",
        titleEn: "Fist Power",
        description: "সাহসের নতুন রূপ",
        descriptionEn: "A new form of courage"
    },
    {
        src: "./images/carousel-img/jayan-ayan-3.png",
        alt: "জায়ান ও আয়ানের সুপারহিরো ছবি",
        altEn: "Jayan and Ayan superhero photo",
        title: "সুপারহিরো দল",
        titleEn: "Superhero Team",
        description: "একসঙ্গে এগিয়ে চলা",
        descriptionEn: "Moving forward together"
    }
];

const carouselImages = [
    {
        src: "./images/gallery/jayan-Islamic.jpg",
        alt: "জায়ান ও আয়ান ইসলামিক শক্তি নিয়ে",
        altEn: "Jayan and Ayan with Islamic strength"
    },
    {
        src: "./images/gallery/ayan-Islamic.jpg",
        alt: "আয়ান ও জায়ান ইসলামিক শক্তি নিয়ে",
        altEn: "Ayan and Jayan with Islamic strength"
    },
    {
        src: "./images/carousel-img/jayan-ayan-1.png",
        alt: "জায়ান ও আয়ান একসঙ্গে শক্তি দেখাচ্ছে",
        altEn: "Jayan and Ayan showing strength together"
    },
    {
        src: "./images/carousel-img/jayan-ayan-3.png",
        alt: "জায়ান ও আয়ান সুপারহিরো সাজে",
        altEn: "Jayan and Ayan in superhero costumes"
    },
    {
        src: "./images/carousel-img/jayan-ayan.png",
        alt: "জায়ান ও আয়ান হাসি মুখে",
        altEn: "Jayan and Ayan smiling"
    },
    {
        src: "./images/carousel-img/j+a.png",
        alt: "জায়ান ও আয়ান নতুন সুপারহিরো ছবি",
        altEn: "Jayan and Ayan new superhero photo"
    }
];

const translations = {
    bn: {
        pageTitle: "জায়ান ও আয়ান | সুপারহিরো ভাইয়েরা",
        logoText: "★ জায়ান ও আয়ান",
        description: "জায়ান ও আয়ান — দুই ভাইয়ের সাহস, বন্ধন ও সুপারহিরো অভিযানের গল্প।",
        skip: "মূল বিষয়ে যান",
        navAria: "প্রধান তালিকা",
        home: "প্রথম পাতা",
        about: "পরিচয়",
        moments: "সুপারহিরো মুহূর্ত",
        gallery: "ছবির গ্যালারি",
        footer: "শেষ অংশ",
        menuTitle: "তালিকা",
        mobileMenuAria: "মোবাইল তালিকা",
        closeMenu: "তালিকা বন্ধ করুন",
        openMenu: "তালিকা খুলুন",
        heroTag: "দুই ভাই • এক সুপারহিরো দল",
        heroTitle: "জায়ান ও আয়ান",
        heroSubtitle: "ভাইয়ের বন্ধন, সাহসের শক্তি, স্বপ্নের উড়ান!",
        heroAria: "জায়ান ও আয়ানের সুপারহিরো ছবি",
        prevHero: "আগের হিরো ছবি",
        nextHero: "পরের হিরো ছবি",
        heroDots: "হিরো ছবি নির্বাচন",
        heroDot: "হিরো ছবি",
        heroAction: "আমাদের ছবি দেখো ↓",
        galleryTitle: "ছবির গ্যালারি",
        galleryDescription: "দুই ভাইয়ের দুটি আলাদা পরিচয়, কিন্তু বন্ধন একটাই।",
        galleryPaginationAria: "গ্যালারি পৃষ্ঠা",
        momentsTitle: "আমাদের পরিচয়",
        momentsDescription: "একসঙ্গে থাকলে অভিযান আরও মজার!",
        featureTitle: "দুই ভাই, এক দল!",
        featureParagraph: "আমরা একে অপরের পাশে থাকি, একসঙ্গে হাসি, খেলি আর নতুন নতুন স্বপ্ন দেখি। কখনো দুষ্টুমি করি, কখনো ঝগড়া করি, আবার কিছুক্ষণ পর সব ভুলে একসঙ্গে হাসিতে মেতে উঠি। একসঙ্গে কাটানো প্রতিটি মুহূর্ত আমাদের কাছে অনেক মূল্যবান। আমরা একে অপরের আনন্দের সঙ্গী, দুঃখের সময় ভরসা আর পথচলার অনুপ্রেরণা। সময় বদলাবে, আমরা বড় হব, হয়তো একদিন আলাদা আলাদা পথে চলব। কিন্তু আমাদের ছোটবেলার স্মৃতি আর ভালোবাসা কখনো বদলাবে না। আমরা শুধু ভাই নই, আমরা একে অপরের সবচেয়ে ভালো বন্ধু। আমাদের সবচেয়ে বড় শক্তি আমাদের ভাইয়ের বন্ধন।",
        courage: "সাহস",
        courageDescription: "নতুন কিছু শেখার শক্তি",
        friendship: "বন্ধুত্ব",
        friendshipDescription: "সবসময় একে অপরের পাশে",
        dream: "স্বপ্ন",
        dreamDescription: "একসঙ্গে সামনে এগিয়ে চলা",
        quote: "“দুই ভাই, এক হৃদয়, অসীম স্বপ্ন!”",
        carouselTitle: "আমাদের সুপারহিরো মুহূর্ত",
        carouselAria: "সুপারহিরো ছবির গ্যালারি",
        prevPhoto: "আগের ছবি",
        nextPhoto: "পরের ছবি",
        lightboxAria: "ছবির গ্যালারি",
        closePhoto: "ছবি বন্ধ করুন",
        openPhoto: "বড় করে দেখুন",
        footerAlt: "জায়ান ও আয়ান - ভাইয়ের বন্ধন, সাহসের শক্তি, আজার স্বপ্নের উড়ান",
        footerQuote: "ভাইয়ের বন্ধন,<br>সাহসের শক্তি,<br>আর স্বপ্নের ডানায় উড়ে চলা!",
        footerText: "জায়ান ও আয়ান • আমাদের ছোট্ট সুপারহিরো জগৎ",
        languageButton: "English",
        languageButtonAria: "English ভাষায় দেখুন",
        page: "পৃষ্ঠা"
    },
    en: {
        pageTitle: "Jayan & Ayan | Superhero Brothers",
        logoText: "★ Jayan & Ayan",
        description: "Jayan and Ayan — a story of courage, brotherhood, and superhero adventures.",
        skip: "Skip to main content",
        navAria: "Primary navigation",
        home: "Home",
        about: "About",
        moments: "Superhero Moments",
        gallery: "Photo Gallery",
        footer: "Footer",
        menuTitle: "Menu",
        mobileMenuAria: "Mobile menu",
        closeMenu: "Close menu",
        openMenu: "Open menu",
        heroTag: "Two brothers • One superhero team",
        heroTitle: "Jayan & Ayan",
        heroSubtitle: "Brotherly bond, courage, and dreams!",
        heroAria: "Jayan and Ayan superhero photos",
        prevHero: "Previous hero photo",
        nextHero: "Next hero photo",
        heroDots: "Choose hero photo",
        heroDot: "Hero photo",
        heroAction: "See our photos ↓",
        galleryTitle: "Photo Gallery",
        galleryDescription: "Two brothers, two different identities, but one bond.",
        galleryPaginationAria: "Gallery pages",
        momentsTitle: "Our Story",
        momentsDescription: "Adventures are more fun together!",
        featureTitle: "Two brothers, one team!",
        featureParagraph: "We always stay by each other's side, laugh together, play together, and dream of new adventures. Sometimes we tease each other or argue, but we soon forget everything and smile together again. Every moment we spend together is precious to us. We are each other's companions in happiness, support in sorrow, and inspiration for the journey. Time will change and we will grow up, perhaps walking on separate paths one day. But our childhood memories and love will never change. We are not only brothers; we are each other's closest friends. Our greatest strength is our brotherly bond.",
        courage: "Courage",
        courageDescription: "Strength to learn something new",
        friendship: "Friendship",
        friendshipDescription: "Always beside each other",
        dream: "Dream",
        dreamDescription: "Moving forward together",
        quote: "“Two brothers, one heart, endless dreams!”",
        carouselTitle: "Our Superhero Moments",
        carouselAria: "Superhero photo gallery",
        prevPhoto: "Previous photo",
        nextPhoto: "Next photo",
        lightboxAria: "Photo gallery",
        closePhoto: "Close photo",
        openPhoto: "View larger",
        footerAlt: "Jayan and Ayan - brotherly bond, courage, and dreams",
        footerQuote: "Brotherly bond,<br>strength of courage,<br>fly on the wings of dreams!",
        footerText: "Jayan & Ayan • Our little superhero world",
        languageButton: "বাংলা",
        languageButtonAria: "বাংলা ভাষায় দেখুন",
        page: "Page"
    }
};

function getLocalized(text, englishText) {
    return currentLanguage === "en" ? englishText : text;
}

function formatPageNumber(number) {
    const value = String(number);
    return currentLanguage === "bn"
        ? value.replace(/\d/g, digit => "০১২৩৪৫৬৭৮৯"[digit])
        : value;
}

function renderHeroImages() {
    const slidesContainer = document.querySelector(".hero-slides");
    const dotsContainer = document.querySelector(".hero-slide-dots");

    heroImages.forEach((image, index) => {
        const slide = document.createElement("img");
        slide.className = `hero-art${index === 0 ? " active" : ""}`;
        slide.src = image.src;
        slide.alt = getLocalized(image.alt, image.altEn);
        slidesContainer.append(slide);

        const dot = document.createElement("button");
        dot.className = `hero-slide-dot${index === 0 ? " active" : ""}`;
        dot.type = "button";
        dot.setAttribute("aria-label", `হিরো ছবি ${index + 1}`);
        dotsContainer.append(dot);
    });
}

function renderGalleryImages() {
    const peopleContainer = document.querySelector(".people");

    galleryImages.forEach(image => {
        const person = document.createElement("article");
        person.className = "person";

        const photo = document.createElement("img");
        photo.src = image.src;
        photo.alt = getLocalized(image.alt, image.altEn);

        const title = document.createElement("h3");
        title.textContent = getLocalized(image.title, image.titleEn);

        const description = document.createElement("p");
        description.textContent = getLocalized(image.description, image.descriptionEn);

        person.append(photo, title, description);
        peopleContainer.append(person);
    });
}

function renderCarouselImages() {
    const track = document.querySelector(".carousel-track");

    carouselImages.forEach(image => {
        const card = document.createElement("figure");
        card.className = "carousel-card";

        const photo = document.createElement("img");
        photo.src = image.src;
        photo.alt = getLocalized(image.alt, image.altEn);

        card.append(photo);
        track.append(card);
    });
}

renderHeroImages();
renderGalleryImages();
renderCarouselImages();

/* =========================
   2. Menu and active navigation
   ========================= */
const galleryCards = [...document.querySelectorAll("#gallery .person")];
const heroSlides = [...document.querySelectorAll(".hero-art")];
const heroDots = [...document.querySelectorAll(".hero-slide-dot")];
const carouselTrack = document.querySelector(".carousel-track");
const galleryPagination = document.querySelector(".gallery-pagination");
const galleryPageStatus = document.querySelector(".gallery-page-status");
const galleryPostsPerPage = 4;
let galleryPageButtons = [];
let currentGalleryPage = 1;

const menuToggle = document.querySelector(".menu-toggle");
const menuClose = document.querySelector(".menu-close");
const menuOverlay = document.querySelector(".menu-overlay");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileMenuLinks = [...document.querySelectorAll(".mobile-menu-link")];
const menuLinks = [...document.querySelectorAll(".menu-link, .mobile-menu-link")];
const languageToggle = document.querySelector(".language-toggle");

function setActiveMenu(id) {
    menuLinks.forEach(link => {
        const isActive = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("active", isActive);
        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

function updateActiveMenu() {
    const sections = ["home", "moments", "super-gallery", "gallery", "footer"]
        .map(id => document.getElementById(id))
        .filter(Boolean);
    const marker = window.scrollY + window.innerHeight * .35;
    let activeId = sections[0]?.id;

    sections.forEach(section => {
        if (section.offsetTop <= marker) activeId = section.id;
    });
    setActiveMenu(activeId);
}

function setMobileMenu(open) {
    document.body.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    if (open) {
        mobileMenu.querySelector(".menu-close").focus();
    } else {
        menuToggle.focus();
    }
}

menuToggle.addEventListener("click", () => setMobileMenu(true));
menuClose.addEventListener("click", () => setMobileMenu(false));
menuOverlay.addEventListener("click", () => setMobileMenu(false));
mobileMenuLinks.forEach(link => link.addEventListener("click", () => setMobileMenu(false)));
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
        setMobileMenu(false);
    }
});
window.addEventListener("scroll", updateActiveMenu, { passive: true });
window.addEventListener("resize", updateActiveMenu);
updateActiveMenu();

/* =========================
   3. Gallery pagination
   ========================= */
function createGalleryPageButtons() {
    const pageCount = Math.ceil(galleryCards.length / galleryPostsPerPage);
    galleryPageButtons = Array.from({ length: pageCount }, (_, index) => {
        const page = index + 1;
        const button = document.createElement("button");
        button.className = "gallery-page";
        button.type = "button";
        button.dataset.page = page;
        button.textContent = formatPageNumber(page);
        button.addEventListener("click", () => showGalleryPage(page));
        galleryPagination.insertBefore(button, galleryPageStatus);
        return button;
    });
}

function showGalleryPage(page) {
    currentGalleryPage = Number(page);
    const pageIndex = Number(page) - 1;
    galleryCards.forEach((card, index) => {
        card.hidden = Math.floor(index / galleryPostsPerPage) !== pageIndex;
    });
    galleryPageButtons.forEach((button, index) => {
        const isActive = index === pageIndex;
        button.classList.toggle("active", isActive);
        if (isActive) {
            button.setAttribute("aria-current", "page");
        } else {
            button.removeAttribute("aria-current");
        }
    });
    galleryPageStatus.textContent =
        `${translations[currentLanguage].page} ${formatPageNumber(page)} / ${formatPageNumber(galleryPageButtons.length)}`;
}

function applyLanguage() {
    const copy = translations[currentLanguage];

    document.documentElement.lang = currentLanguage;
    document.title = copy.pageTitle;
    document.querySelector('meta[name="description"]').content = copy.description;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        if (copy[key]) element.textContent = copy[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(element => {
        const key = element.dataset.i18nHtml;
        if (copy[key]) element.innerHTML = copy[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(element => {
        const key = element.dataset.i18nAria;
        if (copy[key]) element.setAttribute("aria-label", copy[key]);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(element => {
        const key = element.dataset.i18nAlt;
        if (copy[key]) element.alt = copy[key];
    });
    document.querySelectorAll("[data-i18n-content]").forEach(element => {
        const key = element.dataset.i18nContent;
        if (copy[key]) element.content = copy[key];
    });

    languageToggle.textContent = copy.languageButton;
    languageToggle.setAttribute("aria-label", copy.languageButtonAria);

    heroSlides.forEach((slide, index) => {
        slide.alt = getLocalized(heroImages[index].alt, heroImages[index].altEn);
    });
    heroDots.forEach((dot, index) => {
        dot.setAttribute("aria-label", `${copy.heroDot} ${formatPageNumber(index + 1)}`);
    });
    carouselTrack.querySelectorAll(".carousel-card img").forEach((photo, index) => {
        photo.alt = getLocalized(carouselImages[index].alt, carouselImages[index].altEn);
    });
    galleryCards.forEach((card, index) => {
        const photo = card.querySelector("img");
        photo.alt =
            getLocalized(galleryImages[index].alt, galleryImages[index].altEn);
        photo.setAttribute("aria-label", `${photo.alt} ${copy.openPhoto}`);
        card.querySelector("h3").textContent =
            getLocalized(galleryImages[index].title, galleryImages[index].titleEn);
        card.querySelector("p").textContent =
            getLocalized(galleryImages[index].description, galleryImages[index].descriptionEn);
    });
    galleryPageButtons.forEach(button => {
        button.textContent = formatPageNumber(Number(button.dataset.page));
    });
    showGalleryPage(currentGalleryPage);
}

languageToggle.addEventListener("click", () => {
    currentLanguage = currentLanguage === "bn" ? "en" : "bn";
    localStorage.setItem("site-language", currentLanguage);
    applyLanguage();
});

createGalleryPageButtons();
showGalleryPage(1);

/* =========================
   4. Gallery lightbox
   ========================= */
const galleryPhotos = [...document.querySelectorAll("#gallery .person img")];
    const galleryLightbox = document.querySelector("#gallery-lightbox");
    const galleryLightboxImage = galleryLightbox.querySelector(".lightbox-image");
    const galleryLightboxCaption = galleryLightbox.querySelector(".lightbox-caption");
    const galleryClose = galleryLightbox.querySelector(".lightbox-close");
    const galleryPrev = galleryLightbox.querySelector(".lightbox-control.prev");
    const galleryNext = galleryLightbox.querySelector(".lightbox-control.next");
    let galleryPhotoIndex = 0;

    function showGalleryPhoto(index) {
      galleryPhotoIndex = (index + galleryPhotos.length) % galleryPhotos.length;
      const photo = galleryPhotos[galleryPhotoIndex];
      galleryLightboxImage.src = photo.src;
      galleryLightboxImage.alt = photo.alt;
      galleryLightboxCaption.textContent = photo.alt;
    }

    function openGalleryPhoto(index) {
      showGalleryPhoto(index);
      galleryLightbox.showModal();
    }

    galleryPhotos.forEach((photo, index) => {
      photo.tabIndex = 0;
      photo.setAttribute("role", "button");
      photo.setAttribute("aria-label", `${photo.alt} বড় করে দেখুন`);
      photo.addEventListener("click", () => openGalleryPhoto(index));
      photo.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openGalleryPhoto(index);
        }
      });
    });

    galleryClose.addEventListener("click", () => galleryLightbox.close());
    galleryPrev.addEventListener("click", () => showGalleryPhoto(galleryPhotoIndex - 1));
    galleryNext.addEventListener("click", () => showGalleryPhoto(galleryPhotoIndex + 1));
    galleryLightbox.addEventListener("click", event => {
      if (event.target === galleryLightbox) galleryLightbox.close();
    });
    galleryLightbox.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft") showGalleryPhoto(galleryPhotoIndex - 1);
      if (event.key === "ArrowRight") showGalleryPhoto(galleryPhotoIndex + 1);
    });

/* =========================
   5. Hero slider
   ========================= */
    const heroPrev = document.querySelector(".hero-slide-arrow.prev");
    const heroNext = document.querySelector(".hero-slide-arrow.next");
    let heroSlideIndex = 0;
    let heroTimer;

    function showHeroSlide(index) {
      heroSlideIndex = (index + heroSlides.length) % heroSlides.length;
      heroSlides.forEach((slide, i) => slide.classList.toggle("active", i === heroSlideIndex));
      heroDots.forEach((dot, i) => dot.classList.toggle("active", i === heroSlideIndex));
    }

    function restartHeroTimer() {
      clearInterval(heroTimer);
      heroTimer = setInterval(() => showHeroSlide(heroSlideIndex + 1), 5000);
    }

    heroPrev.addEventListener("click", () => {
      showHeroSlide(heroSlideIndex - 1);
      restartHeroTimer();
    });
    heroNext.addEventListener("click", () => {
      showHeroSlide(heroSlideIndex + 1);
      restartHeroTimer();
    });
    heroDots.forEach((dot, index) => dot.addEventListener("click", () => {
      showHeroSlide(index);
      restartHeroTimer();
    }));
    restartHeroTimer();

/* =========================
   6. Superhero carousel
   ========================= */
    const carouselPrev = document.querySelector(".carousel-arrow.prev");
    const carouselNext = document.querySelector(".carousel-arrow.next");
    let carouselTimer;

    function updateCarouselButtons() {
      const maxScroll = carouselTrack.scrollWidth - carouselTrack.clientWidth;
      carouselPrev.disabled = carouselTrack.scrollLeft <= 1;
      carouselNext.disabled = carouselTrack.scrollLeft >= maxScroll - 1;
    }

    function moveCarousel(direction, allowLoop = false) {
      const card = carouselTrack.querySelector(".carousel-card");
      const gap = parseFloat(getComputedStyle(carouselTrack).gap) || 0;
      const maxScroll = carouselTrack.scrollWidth - carouselTrack.clientWidth;
      const isAtEnd = carouselTrack.scrollLeft >= maxScroll - 1;

      if (allowLoop && direction > 0 && isAtEnd) {
        carouselTrack.scrollTo({ left: 0, behavior: "smooth" });
        return;
      }

      carouselTrack.scrollBy({
        left: direction * (card.getBoundingClientRect().width + gap),
        behavior: "smooth"
      });
    }

    function restartCarouselTimer() {
      clearInterval(carouselTimer);
      carouselTimer = setInterval(() => moveCarousel(1, true), 4000);
    }

    carouselPrev.addEventListener("click", () => {
      moveCarousel(-1);
      restartCarouselTimer();
    });
    carouselNext.addEventListener("click", () => {
      moveCarousel(1);
      restartCarouselTimer();
    });
    carouselTrack.addEventListener("scroll", updateCarouselButtons);
    window.addEventListener("resize", updateCarouselButtons);
    updateCarouselButtons();
    restartCarouselTimer();

applyLanguage();