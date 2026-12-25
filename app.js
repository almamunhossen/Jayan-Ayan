const galleryCards = [...document.querySelectorAll("#gallery .person")];
const galleryPagination = document.querySelector(".gallery-pagination");
const galleryPageStatus = document.querySelector(".gallery-page-status");
const galleryPostsPerPage = 4;
let galleryPageButtons = [];

const menuToggle = document.querySelector(".menu-toggle");
const menuClose = document.querySelector(".menu-close");
const menuOverlay = document.querySelector(".menu-overlay");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileMenuLinks = [...document.querySelectorAll(".mobile-menu-link")];
const menuLinks = [...document.querySelectorAll(".menu-link, .mobile-menu-link")];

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

function toBengaliNumber(number) {
    return String(number).replace(/\d/g, digit => "০১২৩৪৫৬৭৮৯"[digit]);
}

function createGalleryPageButtons() {
    const pageCount = Math.ceil(galleryCards.length / galleryPostsPerPage);
    galleryPageButtons = Array.from({ length: pageCount }, (_, index) => {
        const page = index + 1;
        const button = document.createElement("button");
        button.className = "gallery-page";
        button.type = "button";
        button.dataset.page = page;
        button.textContent = toBengaliNumber(page);
        button.addEventListener("click", () => showGalleryPage(page));
        galleryPagination.insertBefore(button, galleryPageStatus);
        return button;
    });
}

function showGalleryPage(page) {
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
    galleryPageStatus.textContent = `পৃষ্ঠা ${page} / ${galleryPageButtons.length}`;
}

createGalleryPageButtons();
showGalleryPage(1);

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

    const heroSlides = [...document.querySelectorAll(".hero-art")];
    const heroDots = [...document.querySelectorAll(".hero-slide-dot")];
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

    const carouselTrack = document.querySelector(".carousel-track");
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