(() => {
  "use strict";

  const root = document.documentElement;
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Scroll Progress Bar & Card Spotlight Hover
     ------------------------------------------------------------------------ */
  const scrollProgress = document.getElementById("scrollProgress");
  if (scrollProgress) {
    window.addEventListener(
      "scroll",
      () => {
        const scrollTop = window.scrollY;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
      },
      { passive: true }
    );
  }

  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    });
  });

  /* ------------------------------------------------------------------------
     Role Badge Subtle Rotation
     ------------------------------------------------------------------------ */
  const typedRoleEl = document.getElementById("typedRole");
  if (typedRoleEl) {
    const roles = [
      "Full Stack Developer",
      "React & Node.js Engineer",
      "GraphQL & Distributed Systems",
    ];
    let roleIdx = 0;
    setInterval(() => {
      roleIdx = (roleIdx + 1) % roles.length;
      typedRoleEl.textContent = roles[roleIdx];
    }, 3600);
  }

  /* ------------------------------------------------------------------------
     Theme Toggle
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  applyTheme(savedTheme);

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (!themeToggle) return;
    const icon = themeToggle.querySelector("i");
    if (icon) {
      icon.className =
        theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
    }
  }

  themeToggle?.addEventListener("click", () => {
    const nextTheme =
      root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });

  /* ------------------------------------------------------------------------
     Mobile Navigation
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  function closeNav() {
    navMenu?.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  }

  navToggle?.addEventListener("click", () => {
    const isOpen = navMenu?.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  navMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  /* ------------------------------------------------------------------------
     Active Nav Link on Scroll & Reveal Animations
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      return id ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document
      .querySelectorAll(".reveal")
      .forEach((el) => revealObserver.observe(el));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === activeId
            );
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));
  } else {
    document
      .querySelectorAll(".reveal")
      .forEach((el) => el.classList.add("visible"));
  }

  /* ------------------------------------------------------------------------
     Hero Portrait Switcher
     ------------------------------------------------------------------------ */
  const heroPortrait = document.getElementById("heroPortrait");
  const portraitDots = Array.from(document.querySelectorAll(".portrait-dot"));
  let portraitIndex = 0;

  function setPortrait(index) {
    if (!heroPortrait || !portraitDots.length) return;
    portraitIndex = (index + portraitDots.length) % portraitDots.length;
    const dot = portraitDots[portraitIndex];
    const src = dot.getAttribute("data-src");
    const pos = dot.getAttribute("data-pos") || "center center";
    if (src) heroPortrait.src = src;
    heroPortrait.style.objectPosition = pos;
    portraitDots.forEach((btn, idx) => {
      btn.classList.toggle("active", idx === portraitIndex);
    });
  }

  setPortrait(0);

  let portraitTimer = setInterval(() => {
    setPortrait(portraitIndex + 1);
  }, 5500);

  portraitDots.forEach((dot, idx) => {
    dot.addEventListener("click", () => {
      clearInterval(portraitTimer);
      setPortrait(idx);
    });
  });

  /* ------------------------------------------------------------------------
     Project Category Filter
     ------------------------------------------------------------------------ */
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const matches = filter === "all" || category === filter;
        card.classList.toggle("hidden", !matches);
      });
    });
  });

  /* ------------------------------------------------------------------------
     Beyond Code Gallery Carousel
     ------------------------------------------------------------------------ */
  const galleryItems = [
    {
      src: "./media/IMG-20260311-WA0001.jpg",
      caption: "Team trip departure — New Delhi Station",
      fit: "contain",
    },
    {
      src: "./media/IMG-20260311-WA0002.jpg",
      caption: "Travel memories with colleagues",
      fit: "contain",
    },
    {
      src: "./media/IMG-20260311-WA0003.jpg",
      caption: "Travel squad portrait",
      fit: "contain",
    },
    {
      src: "./media/IMG_20260911_012117.png",
      caption: "Studio editorial portrait",
      fit: "cover",
      pos: "center 18%",
    },
    {
      src: "./media/file_000000007c4c81f889d266714903cd49.png",
      caption: "Full-length studio portrait",
      fit: "contain",
    },
    {
      src: "./media/office1.jpg",
      caption: "Team celebration & evening get-together",
      fit: "cover",
      pos: "center 22%",
    },
    {
      src: "./media/office2.jpg",
      caption: "With colleagues at a team outing",
      fit: "cover",
      pos: "center 25%",
    },
    {
      src: "./media/office4.jpg",
      caption: "Corporate recognition & team event",
      fit: "cover",
      pos: "center 25%",
    },
    {
      src: "./media/my.jpg",
      caption: "Mumbai coastline",
      fit: "contain",
    },
    {
      src: "./media/snow2.jpg",
      caption: "Mountain trip & snowy trails",
      fit: "cover",
      pos: "center 40%",
    },
  ];

  const galleryImg = document.getElementById("galleryImage");
  const galleryCaption = document.getElementById("galleryCaption");
  const galleryCounter = document.getElementById("galleryCounter");
  const galleryThumbs = document.getElementById("galleryThumbs");
  const galleryPrev = document.getElementById("galleryPrev");
  const galleryNext = document.getElementById("galleryNext");
  let currentSlide = 0;

  function renderGallery(index) {
    currentSlide = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentSlide];
    if (galleryImg) {
      galleryImg.src = item.src;
      galleryImg.alt = item.caption;
      galleryImg.classList.toggle("fit-contain", item.fit === "contain");
      galleryImg.style.objectPosition = item.pos || "center center";
    }
    if (galleryCaption) galleryCaption.textContent = item.caption;
    if (galleryCounter) {
      galleryCounter.textContent = `${currentSlide + 1} / ${galleryItems.length}`;
    }
    galleryThumbs?.querySelectorAll(".thumb-btn").forEach((thumb, idx) => {
      thumb.classList.toggle("active", idx === currentSlide);
    });
  }

  if (galleryThumbs) {
    galleryItems.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "thumb-btn";
      btn.setAttribute("aria-label", `View photo ${idx + 1}: ${item.caption}`);
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.caption;
      img.loading = "lazy";
      btn.appendChild(img);
      btn.addEventListener("click", () => renderGallery(idx));
      galleryThumbs.appendChild(btn);
    });
    renderGallery(0);
  }

  galleryPrev?.addEventListener("click", () => renderGallery(currentSlide - 1));
  galleryNext?.addEventListener("click", () => renderGallery(currentSlide + 1));

  /* ------------------------------------------------------------------------
     Gallery Fullscreen Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const openLightboxBtn = document.getElementById("openLightbox");
  const lightboxCloseBtn = document.getElementById("lightboxClose");
  const lightboxPrevBtn = document.getElementById("lightboxPrev");
  const lightboxNextBtn = document.getElementById("lightboxNext");

  function syncLightbox() {
    const item = galleryItems[currentSlide];
    if (!item || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = `${item.caption} (${currentSlide + 1}/${galleryItems.length})`;
  }

  function openLightbox() {
    if (!lightbox) return;
    syncLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  openLightboxBtn?.addEventListener("click", openLightbox);
  galleryImg?.addEventListener("click", openLightbox);
  lightboxCloseBtn?.addEventListener("click", closeLightbox);
  lightboxPrevBtn?.addEventListener("click", () => {
    renderGallery(currentSlide - 1);
    syncLightbox();
  });
  lightboxNextBtn?.addEventListener("click", () => {
    renderGallery(currentSlide + 1);
    syncLightbox();
  });
  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") {
      renderGallery(currentSlide - 1);
      syncLightbox();
    }
    if (event.key === "ArrowRight") {
      renderGallery(currentSlide + 1);
      syncLightbox();
    }
  });

  /* ------------------------------------------------------------------------
     Badminton Video Clip Switcher
     ------------------------------------------------------------------------ */
  const badmintonVideo = document.getElementById("badmintonVideo");
  const videoTabs = Array.from(document.querySelectorAll(".video-tab"));

  videoTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const videoSrc = tab.getAttribute("data-video");
      if (!videoSrc || !badmintonVideo) return;
      videoTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      badmintonVideo.pause();
      badmintonVideo.src = videoSrc;
      badmintonVideo.load();
    });
  });

  /* ------------------------------------------------------------------------
     Copy to Clipboard
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied "${text}" to clipboard`);
      } catch {
        showToast(`Copy manually: ${text}`);
      }
    });
  });

  /* ------------------------------------------------------------------------
     Static Mailto Contact Form
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("senderName")?.value.trim() || "";
    const subject =
      document.getElementById("senderSubject")?.value.trim() ||
      "Portfolio Inquiry";
    const message = document.getElementById("senderMessage")?.value.trim() || "";

    const body = `Hi Mahesh,%0D%0A%0D%0A${encodeURIComponent(
      message
    )}%0D%0A%0D%0ABest,%0D%0A${encodeURIComponent(name)}`;
    const mailtoUrl = `mailto:korimahesh079@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${body}`;

    window.location.href = mailtoUrl;
    if (formFeedback) {
      formFeedback.textContent =
        "Opening your email client with your pre-filled message...";
    }
    showToast("Opening email draft...");
  });

  /* ------------------------------------------------------------------------
     Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
