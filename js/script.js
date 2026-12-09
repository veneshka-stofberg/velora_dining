"use strict";

/* VELORA STUDIO — PHASE 4 CLEAN JAVASCRIPT */

const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

let menuAnimation = null;
let galleryPhotos = [];

// UTILITIES

function setText(selector, value) {
  const element = $(selector);

  if (element && value != null) {
    element.textContent = String(value);
  }
}

function formatPrice(price) {
  try {
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: SITE_CONFIG.currency || "ZAR",
      maximumFractionDigits: 0
    }).format(price);
  } catch {
    return `R${Number(price).toFixed(0)}`;
  }
}

function localDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function highlightText(element, sentence, accent) {
  if (!element) return;

  element.replaceChildren();

  const text = String(sentence || "");
  const word = String(accent || "");

  const index = word
    ? text.toLowerCase().indexOf(word.toLowerCase())
    : -1;

  if (index < 0) {
    element.textContent = text;
    return;
  }

  element.append(
    document.createTextNode(text.slice(0, index))
  );

  const emphasis = document.createElement("em");
  emphasis.textContent = text.slice(
    index,
    index + word.length
  );

  element.append(emphasis);

  element.append(
    document.createTextNode(
      text.slice(index + word.length)
    )
  );
}


function backgroundURL(url) {
  const safe = JSON.stringify(String(url || ""));
  return `url(${safe})`;
}



// BRANDING

function applyBranding() {
  const branding = SITE_CONFIG.branding;
  const root = document.documentElement;

  const colours = {
    "--bg": branding.background,
    "--bg-soft": branding.backgroundSoft,
    "--bg-card": branding.backgroundCard,
    "--gold": branding.gold,
    "--gold-light": branding.goldLight,
    "--cream": branding.cream,
    "--muted": branding.muted
  };

  Object.entries(colours).forEach(([name, value]) => {
    if (value) root.style.setProperty(name, value);
  });

  if (/^#[0-9a-f]{6}$/i.test(branding.gold)) {
    const red = Number.parseInt(
      branding.gold.slice(1, 3), 16
    );

    const green = Number.parseInt(
      branding.gold.slice(3, 5), 16
    );

    const blue = Number.parseInt(
      branding.gold.slice(5, 7), 16
    );

    root.style.setProperty(
      "--line",
      `rgba(${red},${green},${blue},.24)`
    );

    root.style.setProperty(
      "--cursor-color",
      `rgba(${red},${green},${blue},.055)`
    );
  }

  const theme = $('meta[name="theme-color"]');

  if (theme) {
    theme.content = branding.background;
  }

  const glow = $("#cursorGlow");

  if (glow) {
    glow.style.background =
      "radial-gradient(circle," +
      "var(--cursor-color,rgba(199,166,116,.055))," +
      "transparent 70%)";
  }
}

// LOGOS AND FAVICON

function applyLogos() {
  const branding = SITE_CONFIG.branding;
  const restaurant = SITE_CONFIG.restaurant;

  const favicon = $("#siteFavicon");

  if (favicon && branding.favicon) {
    favicon.href = branding.favicon;
  }

  ["#headerLogo", ".footer-logo"].forEach(selector => {
    const container = $(selector);
    if (!container) return;

    const image = container.querySelector(".custom-logo");
    const textLogo = container.querySelector(".text-logo");

    container.setAttribute(
      "aria-label",
      `${restaurant.fullName} — Return to homepage`
    );

    if (!image || !textLogo) return;

    image.hidden = true;
    textLogo.hidden = false;

    if (branding.logoMode !== "image" || !branding.logo) {
      return;
    }

    image.onload = () => {
      image.hidden = false;
      textLogo.hidden = true;
    };

    image.onerror = () => {
      image.hidden = true;
      textLogo.hidden = false;

      console.warn(
        "VELORA: Custom logo could not load."
      );
    };

    image.src = branding.logo;

    if (image.complete && image.naturalWidth > 0) {
      image.hidden = false;
      textLogo.hidden = true;
    }
  });
}

// RESTAURANT CONTENT

function applyRestaurantIdentity() {
  const restaurant = SITE_CONFIG.restaurant;

  document.title =
    `${restaurant.fullName} | An Exceptional Dining Experience`;

  const description =
    `${restaurant.fullName} in ${restaurant.city}. ` +
    restaurant.heroDescription;

  const meta = $("#siteDescription");
  const ogTitle = $("#ogTitle");
  const ogDescription = $("#ogDescription");

  if (meta) meta.content = description;
  if (ogTitle) ogTitle.content = restaurant.fullName;
  if (ogDescription) ogDescription.content = description;

  $$("[data-brand-name]").forEach(element => {
    element.textContent = restaurant.name;
  });

  $$("[data-brand-subtitle]").forEach(element => {
    element.textContent = restaurant.subtitle;
  });

  setText("#heroEyebrow", restaurant.heroEyebrow);
  setText("#heroLineOne", restaurant.heroLineOne);

  highlightText(
    $("#heroLineTwo"),
    restaurant.heroLineTwo,
    restaurant.heroAccent
  );

  setText(
    "#heroDescription",
    restaurant.heroDescription
  );

  setText(
    "#heroLocation",
    `EST. ${restaurant.established} · ` +
    restaurant.city.toUpperCase()
  );

  highlightText(
    $("#philosophyTitle"),
    restaurant.philosophyTitle,
    restaurant.philosophyAccent
  );

  const paragraphs = $("#philosophyParagraphs");

  if (paragraphs) {
    paragraphs.replaceChildren();

    (restaurant.philosophyParagraphs || []).forEach(text => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      paragraphs.appendChild(paragraph);
    });
  }

  highlightText(
    $("#quoteText"),
    restaurant.quote,
    restaurant.quoteAccent
  );

  highlightText(
    $("#experienceTitle"),
    restaurant.experienceTitle,
    restaurant.experienceAccent
  );

  setText(
    "#experienceDescription",
    restaurant.experienceDescription
  );

  setText("#footerTagline", restaurant.tagline);

  setText(
    "#copyrightName",
    restaurant.fullName.toUpperCase()
  );

  setText(
    "#studioCredit",
    SITE_CONFIG.footer.credit
  );

  setText(
    "#lightboxBrand",
    `${restaurant.name} / GALLERY`
  );

  setText("#year", new Date().getFullYear());
}

// PHOTOGRAPHY

function applyImages() {
  const images = SITE_CONFIG.images;

  const hero = $("#heroImage");
  const experience = $("#experienceImage");
  const quote = $("#quoteBackground");

  if (hero && images.hero) {
    hero.style.backgroundImage =
      backgroundURL(images.hero);
  }

  if (experience && images.experience) {
    experience.style.backgroundImage =
      backgroundURL(images.experience);
  }

  if (quote && images.quote) {
    quote.style.backgroundImage =
      "linear-gradient(rgba(13,12,10,.84)," +
      "rgba(13,12,10,.9)), " +
      backgroundURL(images.quote);
  }

  const main = $("#aboutMainImage");
  const small = $("#aboutSmallImage");

  if (main && images.aboutMain) {
    main.src = images.aboutMain;
  }

  if (small && images.aboutSmall) {
    small.src = images.aboutSmall;
  }
}

// CONTACT INFORMATION

function applyContactDetails() {
  const contact = SITE_CONFIG.contact;

  setText("#restaurantAddress", contact.address);
  setText("#restaurantHours", contact.openingHours);

  const maps = $("#mapsLink");

  if (maps) {
    if (contact.mapsUrl) {
      maps.href = contact.mapsUrl;
      maps.hidden = false;
    } else {
      maps.removeAttribute("href");
      maps.hidden = true;
    }
  }

  const phone = $("#phoneLink");

  if (phone) {
    if (contact.phone) {
      phone.textContent = contact.phone;
      phone.href =
        "tel:" + contact.phone.replaceAll(/[^\d+]/g, "");
    } else {
      phone.textContent = "Phone details coming soon";
      phone.removeAttribute("href");
    }
  }

  const email = $("#emailLink");

  if (email) {
    if (contact.email) {
      email.textContent = contact.email;
      email.href = `mailto:${contact.email}`;
    } else {
      email.textContent = "Email details coming soon";
      email.removeAttribute("href");
    }
  }
}

// SOCIAL MEDIA

function safeSocialURL(value) {
  if (!value) return null;

  try {
    const url = new URL(value);

    if (!["https:", "http:"].includes(url.protocol)) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}

function applySocialLinks() {
  const social = SITE_CONFIG.social || {};

  const platforms = [
    ["instagram", "Instagram"],
    ["facebook", "Facebook"],
    ["tiktok", "TikTok"]
  ];

  const contact = $("#contactSocialLinks");
  const footer = $("#footerSocialLinks");
  const wrapper = $("#contactSocialWrap");

  contact?.replaceChildren();
  footer?.replaceChildren();

  let count = 0;

  platforms.forEach(([key, label]) => {
    const url = safeSocialURL(social[key]);

    if (!url) return;

    count++;

    [contact, footer].forEach(container => {
      if (!container) return;

      const link = document.createElement("a");

      link.href = url;
      link.textContent = label;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      link.setAttribute(
        "aria-label",
        `${label} (opens in a new tab)`
      );

      container.appendChild(link);
    });
  });

  if (wrapper) {
    wrapper.hidden = count === 0;
  }
}

// TEXT-ONLY MENU

function renderMenu(category = "starters", animate = true) {
  const grid = $("#menuGrid");
  if (!grid) return;

  if (menuAnimation) {
    menuAnimation.kill();
    menuAnimation = null;
  }

  grid.replaceChildren();

  const dishes = SITE_CONFIG.menu[category] || [];

  dishes.forEach(dish => {
    const article = document.createElement("article");
    article.className = "menu-list-item";

    const info = document.createElement("div");
    info.className = "menu-item-info";

    const name = document.createElement("h3");
    name.className = "menu-item-name";
    name.textContent = dish.name;

    const description = document.createElement("p");
    description.className = "menu-item-description";
    description.textContent = dish.description || "";

    const price = document.createElement("span");
    price.className = "menu-item-price";
    price.textContent = formatPrice(dish.price);

    info.append(name, description);
    article.append(info, price);
    grid.appendChild(article);
  });

  if (
    animate &&
    !reducedMotion &&
    typeof gsap !== "undefined"
  ) {
    menuAnimation = gsap.fromTo(
      grid.querySelectorAll(".menu-list-item"),
      { opacity: 0, y: 25 },
      {
        opacity: 1,
        y: 0,
        duration: .65,
        stagger: .1,
        ease: "power3.out",
        clearProps: "all"
      }
    );
  }
}

function initMenuTabs() {
  $$(".menu-tab").forEach(button => {
    button.addEventListener("click", () => {
      if (button.classList.contains("active")) return;

      $$(".menu-tab").forEach(tab => {
        tab.classList.remove("active");
        tab.setAttribute("aria-pressed", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      renderMenu(button.dataset.category);
    });
  });
}

// GALLERY CARDS

function renderGallery() {
  const grid = $("#galleryGrid");
  if (!grid) return;

  grid.replaceChildren();
  galleryPhotos = SITE_CONFIG.gallery || [];

  galleryPhotos.forEach((photo, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "gallery-item reveal";

    if (index === 0) {
      button.classList.add("gallery-tall");
    }

    button.setAttribute(
      "aria-label",
      `View gallery image: ${photo.title}`
    );

    const image = document.createElement("img");

    image.src = photo.image;
    image.alt = photo.alt || photo.title;
    image.loading = "lazy";
    image.decoding = "async";

    const caption = document.createElement("span");

    caption.textContent =
      `${String(index + 1).padStart(2, "0")} / ` +
      photo.title;

    const expand = document.createElement("span");

    expand.className = "gallery-expand";
    expand.textContent = "↗";
    expand.setAttribute("aria-hidden", "true");

    button.append(image, caption, expand);
    grid.appendChild(button);
  });
}

// NATIVE FULLSCREEN DIALOG

function initGallery() {
  const lightbox = $("#lightbox");
  const image = $("#lightboxImage");
  const caption = $("#lightboxCaption");
  const counter = $("#lightboxCounter");
  const close = $("#lightboxClose");
  const prev = $("#lightboxPrev");
  const next = $("#lightboxNext");

  if (
    !lightbox ||
    !image ||
    !caption ||
    !counter ||
    !close ||
    !prev ||
    !next
  ) return;

  let current = 0;
  let lastFocus = null;

  function show(index) {
    if (!galleryPhotos.length) return;

    current =
      (index + galleryPhotos.length) % galleryPhotos.length;

    const photo = galleryPhotos[current];

    image.src = photo.image;
    image.alt = photo.alt || photo.title;
    caption.textContent = photo.title;

    counter.textContent =
      `${String(current + 1).padStart(2, "0")} / ` +
      String(galleryPhotos.length).padStart(2, "0");

    if (
      !reducedMotion &&
      typeof gsap !== "undefined"
    ) {
      gsap.fromTo(
        ".lightbox-image-wrap",
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: .35,
          overwrite: "auto"
        }
      );
    }
  }

  function open(index) {
    if (!galleryPhotos.length) return;

    lastFocus = document.activeElement;
    show(index);

    lightbox.showModal();
    document.body.classList.add("lightbox-open");
    close.focus();
  }

  function hide() {
    if (!lightbox.open) return;

    lightbox.close();
  }

  lightbox.addEventListener("close", () => {
    document.body.classList.remove("lightbox-open");

    if (lastFocus?.isConnected) {
      lastFocus.focus();
    }
  });

  $$(".gallery-item").forEach((button, index) => {
    button.addEventListener("click", () => open(index));
  });

  close.addEventListener("click", hide);
  prev.addEventListener("click", () => show(current - 1));
  next.addEventListener("click", () => show(current + 1));

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) hide();
  });

  lightbox.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") {
      show(current - 1);
    }

    if (event.key === "ArrowRight") {
      show(current + 1);
    }
  });

  let startX = 0;

  lightbox.addEventListener("touchstart", event => {
    startX = event.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener("touchend", event => {
    const difference =
      event.changedTouches[0].screenX - startX;

    if (Math.abs(difference) < 60) return;

    show(current + (difference < 0 ? 1 : -1));
  }, { passive: true });
}

// MOBILE NAVIGATION

function initMobileNavigation() {
  const toggle = $("#menuToggle");
  const nav = $("#mobileNav");

  if (!toggle || !nav) return;

  function closeMenu(restoreFocus = false) {
    const wasOpen = nav.classList.contains("open");

    if (restoreFocus && wasOpen) {
      toggle.focus();
    }

    nav.classList.remove("open");
    nav.inert = true;

    toggle.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");

    document.body.classList.remove("menu-open");
  }

  toggle.addEventListener("click", () => {
    const shouldOpen = !nav.classList.contains("open");

    if (!shouldOpen) {
      closeMenu(true);
      return;
    }

    nav.inert = false;
    nav.classList.add("open");
    toggle.classList.add("open");

    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");

    document.body.classList.add("menu-open");

    nav.querySelector("a")?.focus();
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => closeMenu());
  });

  document.addEventListener("keydown", event => {
    if (!nav.classList.contains("open")) return;

    if (event.key === "Escape") {
      closeMenu(true);
      return;
    }

    if (event.key === "Tab") {
      const focusable = [
        toggle,
        ...nav.querySelectorAll("a")
      ];

      const first = focusable[0];
      const last = focusable.at(-1);

      if (
        event.shiftKey &&
        document.activeElement === first
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });
}

// HEADER AND PROGRESS BAR

function initHeader() {
  const header = $("#header");
  const progress = $("#scrollProgress");

  function update() {
    header?.classList.toggle(
      "scrolled",
      window.scrollY > 50
    );

    const total =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const percent = total > 0
      ? Math.min(
          100,
          Math.max(0, window.scrollY / total * 100)
        )
      : 0;

    if (progress) {
      progress.style.width = `${percent}%`;
    }
  }

  window.addEventListener(
    "scroll",
    update,
    { passive: true }
  );

  window.addEventListener("resize", update);
  update();
}

// ACTIVE NAVIGATION LINKS

function initActiveNavigation() {
  if (!("IntersectionObserver" in window)) return;

  const links = $$(".desktop-nav .nav-link");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      links.forEach(link => {
        const active =
          link.getAttribute("href") ===
          `#${entry.target.id}`;

        link.classList.toggle("active", active);

        if (active) {
          link.setAttribute(
            "aria-current",
            "location"
          );
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  }, {
    rootMargin: "-25% 0px -55% 0px"
  });

  $$("main section[id]").forEach(section => {
    observer.observe(section);
  });
}

// RESERVATION FORM OPTIONS

function populateReservationOptions() {
  const settings = SITE_CONFIG.reservations;
  const guests = $("#guestCount");
  const times = $("#bookingTime");

  if (guests) {
    guests.replaceChildren();

    settings.guestOptions.forEach(count => {
      const option = document.createElement("option");

      option.value = String(count);
      option.textContent =
        count === 1 ? "1 Guest" : `${count} Guests`;

      if (count === 2) {
        option.selected = true;
      }

      guests.appendChild(option);
    });
  }

  if (times) {
    times.replaceChildren();

    settings.timeOptions.forEach(time => {
      const option = document.createElement("option");

      option.value = time;
      option.textContent = time;

      if (time === settings.defaultTime) {
        option.selected = true;
      }

      times.appendChild(option);
    });
  }
}

// WHATSAPP ENQUIRY FORM

function initReservations() {
  const form = $("#bookingForm");
  const dateInput = $("#bookingDate");
  const note = $("#bookingNote");

  if (!form || !dateInput || !note) return;

  function updateMinimumDate() {
    dateInput.min = localDateString(new Date());
  }

  updateMinimumDate();

  dateInput.addEventListener(
    "focus",
    updateMinimumDate
  );

  form.addEventListener("submit", event => {
    event.preventDefault();
    updateMinimumDate();

    if (!form.reportValidity()) return;

    const name = $("#guestName").value.trim();
    const guests = $("#guestCount").value;
    const date = dateInput.value;
    const time = $("#bookingTime").value;
    const notes = $("#bookingNotes").value.trim();

    if (!name) {
      $("#guestName").focus();
      return;
    }

    if (date < localDateString(new Date())) {
      dateInput.setCustomValidity(
        "Please choose today or a future date."
      );

      dateInput.reportValidity();
      dateInput.setCustomValidity("");
      return;
    }

    if (date === localDateString(new Date())) {
      const [hours, minutes] =
        time.split(":").map(Number);

      const requested = new Date();
      requested.setHours(hours, minutes, 0, 0);

      if (requested <= new Date()) {
        note.textContent =
          "Please select a future time for today's booking.";

        $("#bookingTime").focus();
        return;
      }
    }

    const restaurant = SITE_CONFIG.restaurant;

    const whatsapp = String(
      SITE_CONFIG.reservations.whatsapp || ""
    ).replaceAll(/\D/g, "");

    const message =
      `Hello ${restaurant.fullName}, ` +
      "I would like to request a reservation.\n\n" +
      `Name: ${name}\n` +
      `Guests: ${guests}\n` +
      `Date: ${date}\n` +
      `Time: ${time}\n` +
      (notes ? `Special requests: ${notes}\n` : "") +
      "\nPlease confirm whether a table is available. Thank you!";

    if (!whatsapp) {
      note.textContent =
        "Demo mode: Add the restaurant's WhatsApp number " +
        "in js/config.js to enable enquiries.";

      alert(
        "This is a demonstration website. " +
        "No reservation enquiry has been sent."
      );

      return;
    }

    const url =
      `https://wa.me/${whatsapp}?text=` +
      encodeURIComponent(message);

    window.location.assign(url);

    note.textContent =
      "Complete your enquiry in WhatsApp. " +
      "Your reservation is not confirmed until " +
      "the restaurant replies.";
  });
}

// CINEMATIC ANIMATIONS

function initAnimations() {
  if (
    reducedMotion ||
    typeof gsap === "undefined"
  ) return;

  const hasScrollTrigger =
    typeof ScrollTrigger !== "undefined";

  if (hasScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  const intro = gsap.timeline({
    defaults: { ease: "power3.out" }
  });

  intro
    .fromTo(
      ".hero-image",
      { scale: 1.18 },
      { scale: 1.08, duration: 2.4 }
    )
    .from(
      ".hero-eyebrow",
      { opacity: 0, y: 20, duration: .7 },
      "-=1.65"
    )
    .from(
      ".hero-line > span",
      {
        yPercent: 110,
        duration: 1.25,
        stagger: .18
      },
      "-=.5"
    )
    .from(
      ".hero-description",
      { opacity: 0, y: 25, duration: .8 },
      "-=.65"
    )
    .from(
      ".hero-actions",
      { opacity: 0, y: 25, duration: .8 },
      "-=.55"
    )
    .from(
      ".hero-bottom",
      { opacity: 0, duration: .7 },
      "-=.5"
    );

  if (!hasScrollTrigger) return;

  $$(".reveal").forEach(element => {
    gsap.fromTo(
      element,
      { opacity: 0, y: 55 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 90%",
          once: true
        }
      }
    );
  });

  gsap.to(".hero-image", {
    yPercent: 12,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  gsap.fromTo(
    ".experience-image",
    { scale: 1.08 },
    {
      scale: 1.2,
      ease: "none",
      scrollTrigger: {
        trigger: ".experience-section",
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    }
  );
}

// CURSOR GLOW

function initCursorGlow() {
  const glow = $("#cursorGlow");

  if (
    !glow ||
    reducedMotion ||
    !window.matchMedia("(pointer: fine)").matches
  ) return;

  let x = -500;
  let y = -500;

  window.addEventListener(
    "pointermove",
    event => {
      x = event.clientX;
      y = event.clientY;
      glow.style.opacity = "1";
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    glow.style.opacity = "0";
  });

  if (typeof gsap !== "undefined") {
    const moveX = gsap.quickTo(glow, "left", {
      duration: .5,
      ease: "power3.out"
    });

    const moveY = gsap.quickTo(glow, "top", {
      duration: .5,
      ease: "power3.out"
    });

    window.addEventListener(
      "pointermove",
      () => {
        moveX(x);
        moveY(y);
      },
      { passive: true }
    );
  } else {
    window.addEventListener(
      "pointermove",
      () => {
        glow.style.left = `${x}px`;
        glow.style.top = `${y}px`;
      },
      { passive: true }
    );
  }
}

// MAGNETIC BUTTONS

function initMagneticButtons() {
  if (
    reducedMotion ||
    typeof gsap === "undefined" ||
    !window.matchMedia("(pointer: fine)").matches
  ) return;

  $$(".magnetic").forEach(button => {
    button.addEventListener("pointermove", event => {
      const rect = button.getBoundingClientRect();

      const x =
        event.clientX - rect.left - rect.width / 2;

      const y =
        event.clientY - rect.top - rect.height / 2;

      gsap.to(button, {
        x: x * .12,
        y: y * .12,
        duration: .3,
        overwrite: "auto"
      });
    });

    button.addEventListener("pointerleave", () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: .5,
        ease: "elastic.out(1,.5)"
      });
    });
  });
}

// LOADING SCREEN

function initLoader() {
  const loader = $("#loader");
  if (!loader) return;

  window.setTimeout(() => {
    loader.classList.add("hidden");
  }, reducedMotion ? 100 : 1450);
}

// START WEBSITE

document.addEventListener("DOMContentLoaded", () => {
  if (typeof SITE_CONFIG === "undefined") {
    console.error(
      "VELORA: config.js is missing. " +
      "Load it before script.js."
    );

    $("#loader")?.classList.add("hidden");
    return;
  }

  try {
    applyBranding();
    applyRestaurantIdentity();
    applyLogos();
    applyImages();
    applyContactDetails();
    applySocialLinks();

    renderMenu("starters", false);
    initMenuTabs();

    renderGallery();
    initGallery();

    populateReservationOptions();
    initReservations();

    initMobileNavigation();
    initHeader();
    initActiveNavigation();

    initAnimations();
    initCursorGlow();
    initMagneticButtons();

    console.log(
      `${SITE_CONFIG.restaurant.fullName} — ` +
      "VELORA Studio Phase 4 clean edition ready."
    );
  } catch (error) {
    console.error(
      "VELORA Phase 4 initialisation error:",
      error
    );
  } finally {
    initLoader();
  }
});
