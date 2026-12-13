
/* ============================================================
   IMAZIGHN STORE
   Main JavaScript
   GSAP + ScrollTrigger + Products + WhatsApp Orders
   ============================================================ */

"use strict";


/* ============================================================
   01. STORE CONFIGURATION
   ============================================================ */

const IMAZIGHN = {
  name: "IMAZIGHN",

  currency: "MAD",

  price: 350,

  shipping: 0,

  whatsapp: "212610067951",

  sizes: ["S", "M", "L", "XL", "XXL"],

  products: {
    "black-white": {
      name: "Black Hoodie — White Amazigh Logo",
      color: "Black",
      logo: "White Amazigh Logo",
      front: "images/black-white-front.jpeg",
      back: "images/black-white-back.jpeg"
    },

    "white-black": {
      name: "White Hoodie — Black Amazigh Logo",
      color: "White",
      logo: "Black Amazigh Logo",
      front: "images/white-black-front.jpeg",
      back: "images/white-black-back.jpeg"
    },

    "black-color": {
      name: "Black Hoodie — Amazigh Colors",
      color: "Black",
      logo: "Multicolor Amazigh Logo",
      front: "images/black-color-front.jpeg",
      back: "images/black-color-back.jpeg"
    },

    "white-color": {
      name: "White Hoodie — Amazigh Colors",
      color: "White",
      logo: "Multicolor Amazigh Logo",
      front: "images/white-color-front.jpeg",
      back: "images/white-color-back.jpeg"
    }
  }
};


/* ============================================================
   02. DOM HELPERS
   ============================================================ */

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  Array.from(parent.querySelectorAll(selector));


/* ============================================================
   03. DOM ELEMENTS
   ============================================================ */

const elements = {
  nav: $("#nav"),
  menuToggle: $("#menuToggle"),

  productSelect: $("#productSelect"),
  sizeSelect: $("#sizeSelect"),
  genderSelect: $("#genderSelect"),
  quantitySelect: $("#quantitySelect"),

  orderForm: $("#orderForm"),
  submitOrder: $("#submitOrder"),

  frontImage: $("#selectedFrontImage"),
  backImage: $("#selectedBackImage"),

  customerName: $("#customerName"),
  customerPhone: $("#customerPhone"),
  customerCity: $("#customerCity"),
  customerAddress: $("#customerAddress"),
  customerNote: $("#customerNote"),

  orderSummary: $("#orderSummary")
};


/* ============================================================
   04. GENERAL FUNCTIONS
   ============================================================ */

function formatPrice(value) {
  return `${Number(value).toLocaleString("fr-MA")} DH`;
}


function getProduct(key) {
  return IMAZIGHN.products[key] || null;
}


function getSelectedProduct() {
  return getProduct(
    elements.productSelect?.value || ""
  );
}


function safeScrollTo(selector) {
  const target = $(selector);

  if (!target) return;

  target.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}


function setText(selector, value) {
  const element = $(selector);

  if (element) {
    element.textContent = value;
  }
}


/* ============================================================
   05. INITIALIZATION
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  initializeNavigation();

  initializeHeroAnimations();

  initializeHeroCards();

  initializeScrollAnimations();

  initializeCounters();

  initializeProductCards();

  initializeProductSelection();

  initializeOrderForm();

  initializeButtons();

  initializeImageFallbacks();

  updateOrderSummary();

  console.info(
    "%c IMAZIGHN STORE ",
    "background:#111;color:#fff;padding:8px 14px;font-weight:bold;"
  );

  console.info("WhatsApp order system initialized.");

});


/* ============================================================
   06. NAVIGATION
   ============================================================ */

function initializeNavigation() {

  const nav = elements.nav;
  const menu = elements.menuToggle;
  const links = $(".nav-links");

  if (menu && links) {

    menu.addEventListener("click", () => {

      const isOpen = links.classList.toggle("active");

      menu.classList.toggle("active", isOpen);

      menu.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    });

    $$(".nav-links a").forEach(link => {

      link.addEventListener("click", () => {

        links.classList.remove("active");

        menu.classList.remove("active");

        menu.setAttribute(
          "aria-expanded",
          "false"
        );

      });

    });

  }

  if (nav) {

    window.addEventListener("scroll", () => {

      nav.classList.toggle(
        "scrolled",
        window.scrollY > 30
      );

    }, { passive: true });

  }

}


/* ============================================================
   07. HERO ANIMATIONS
   ============================================================ */

function initializeHeroAnimations() {

  if (!window.gsap) return;

  if (window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion) return;

  gsap.set("#nav", {
    opacity: 0,
    y: -20
  });

  gsap.set(".small-team .word > span", {
    y: "105%"
  });

  gsap.set(".big-results .letter", {
    y: 80,
    opacity: 0
  });

  gsap.set("#subline", {
    opacity: 0,
    y: 20
  });

  gsap.set(".card", {
    y: -500,
    opacity: 0,
    scale: 0.7
  });

  const intro = gsap.timeline({
    defaults: {
      ease: "power3.out"
    }
  });

  intro

    .to("#nav", {
      opacity: 1,
      y: 0,
      duration: 0.8
    }, 0.1)

    .to(".small-team .word > span", {
      y: "0%",
      duration: 0.9,
      stagger: 0.08
    }, 0.3)

    .to(".big-results .letter", {
      y: 0,
      opacity: 1,
      duration: 0.9,
      stagger: 0.05,
      ease: "back.out(1.6)"
    }, 0.55)

    .to(".card", {
      y: 0,
      opacity: 1,
      scale: 1,

      rotation: (i, el) =>
        parseFloat(el.dataset.rot) || 0,

      duration: 1.1,

      stagger: {
        each: 0.08,
        from: "center"
      },

      ease: "back.out(1.4)"
    }, 0.8)

    .to("#subline", {
      opacity: 1,
      y: 0,
      duration: 0.8
    }, 1.6);

}


/* ============================================================
   08. FLOATING HERO CARDS
   ============================================================ */

function initializeHeroCards() {

  if (!window.gsap) return;

  if (window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches) return;

  const cards = $$(".card");

  cards.forEach((card, i) => {

    const rotation =
      parseFloat(card.dataset.rot) || 0;

    gsap.to(card, {

      y: `+=${8 + (i % 3) * 5}`,

      rotation:
        rotation + (i % 2 === 0 ? 1.5 : -1.5),

      duration: 3 + (i % 4) * 0.5,

      delay: 1.8 + i * 0.1,

      ease: "sine.inOut",

      yoyo: true,

      repeat: -1

    });

  });


  /* MOUSE PARALLAX */

  const hero = $(".hero");

  if (!hero || window.matchMedia(
    "(hover: none)"
  ).matches) return;

  let mx = 0;
  let my = 0;

  let tx = 0;
  let ty = 0;

  let frameRequested = false;

  hero.addEventListener("mousemove", event => {

    const rect = hero.getBoundingClientRect();

    mx = (
      (event.clientX - rect.left) / rect.width - 0.5
    ) * 2;

    my = (
      (event.clientY - rect.top) / rect.height - 0.5
    ) * 2;

    if (!frameRequested) {

      frameRequested = true;

      requestAnimationFrame(updateParallax);

    }

  });

  hero.addEventListener("mouseleave", () => {

    mx = 0;
    my = 0;

    if (!frameRequested) {

      frameRequested = true;

      requestAnimationFrame(updateParallax);

    }

  });


  function updateParallax() {

    tx += (mx - tx) * 0.08;
    ty += (my - ty) * 0.08;

    cards.forEach(card => {

      const depth =
        parseFloat(card.dataset.depth) || 8;

      card.style.translate =
        `${tx * depth}px ${ty * depth * 0.5}px`;

    });

    frameRequested = false;

    if (
      Math.abs(mx - tx) > 0.001 ||
      Math.abs(my - ty) > 0.001
    ) {

      frameRequested = true;

      requestAnimationFrame(updateParallax);

    }

  }


  /* 3D HOVER */

  if (!window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches) return;

  cards.forEach(card => {

    card.addEventListener("mousemove", event => {

      const rect = card.getBoundingClientRect();

      const px =
        (event.clientX - rect.left) / rect.width - 0.5;

      const py =
        (event.clientY - rect.top) / rect.height - 0.5;

      gsap.to(card, {

        rotateX: -py * 16,
        rotateY: px * 16,

        scale: 1.1,
        zIndex: 20,

        duration: 0.4,
        ease: "power2.out",

        transformPerspective: 700,
        overwrite: "auto"

      });

    });

    card.addEventListener("mouseleave", () => {

      gsap.to(card, {

        rotateX: 0,
        rotateY: 0,

        scale: 1,

        duration: 0.8,
        ease: "elastic.out(1, 0.6)",

        overwrite: "auto"

      });

    });

  });

}


/* ============================================================
   09. SCROLL ANIMATIONS
   ============================================================ */

function initializeScrollAnimations() {

  if (!window.gsap || !window.ScrollTrigger) return;

  if (window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches) return;

  gsap.registerPlugin(ScrollTrigger);

  ScrollTrigger.create({

    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: 0.8,

    onUpdate: self => {

      const progress = self.progress;

      gsap.set(".big-results", {

        scale: 1 + 0.15 * progress,
        opacity: 1 - 0.4 * progress

      });

      gsap.set(".small-team", {

        y: -60 * progress,
        opacity: Math.max(0, 1 - progress * 1.5)

      });

      const moves = [

        { x: -260, y: -40, rot: -25 },
        { x: -200, y: 20, rot: -18 },
        { x: -120, y: 80, rot: -10 },
        { x: -40, y: 120, rot: -4 },
        { x: 40, y: 120, rot: 4 },
        { x: 120, y: 80, rot: 12 },
        { x: 200, y: 20, rot: 22 },
        { x: 260, y: -40, rot: 28 }

      ];

      $$(".card").forEach((card, i) => {

        const move = moves[i];

        if (!move) return;

        const rest =
          parseFloat(card.dataset.rot) || 0;

        gsap.set(card, {

          x: move.x * progress,

          y: move.y * progress,

          rotation: rest + move.rot * progress

        });

      });

      gsap.set("#subline", {

        opacity: Math.max(0, 1 - progress * 2)

      });

    }

  });


  /* HEADINGS */

  if ($(".team-head")) {

    gsap.from(
      ".eyebrow, .team-head h2, .team-head p",
      {

        opacity: 0,
        y: 30,

        duration: 0.9,
        stagger: 0.1,

        ease: "power3.out",

        scrollTrigger: {
          trigger: ".team-head",
          start: "top 80%"
        }

      }
    );

  }


  /* PRODUCTS */

  if ($(".team-grid")) {

    gsap.from(".t-card", {

      opacity: 0,
      y: 80,
      scale: 0.92,

      rotation: i => i % 2 === 0 ? -3 : 3,

      duration: 1,
      stagger: 0.08,

      ease: "back.out(1.3)",

      scrollTrigger: {
        trigger: ".team-grid",
        start: "top 82%"
      }

    });

  }


  /* STORY */

  if ($(".story-section")) {

    gsap.from(".story-section", {

      opacity: 0,
      y: 60,

      duration: 1,
      ease: "power3.out",

      scrollTrigger: {
        trigger: ".story-section",
        start: "top 85%"
      }

    });

  }


  /* STATS */

  if ($(".stats-inner")) {

    gsap.from(".stats-inner", {

      opacity: 0,
      y: 60,
      scale: 0.97,

      duration: 1.2,
      ease: "power3.out",

      scrollTrigger: {
        trigger: ".stats",
        start: "top 80%"
      }

    });

  }


  /* ORDER */

  if ($(".order-section")) {

    gsap.from(".order-form, .order-aside", {

      opacity: 0,
      y: 45,

      duration: 0.9,
      stagger: 0.15,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".order-section",
        start: "top 80%"
      }

    });

  }

}


/* ============================================================
   10. ANIMATED COUNTERS
   ============================================================ */

function initializeCounters() {

  if (!window.gsap) return;

  const counters = $$(".stat-block .num");

  if (!counters.length) return;

  const animateCounter = el => {

    const target = parseFloat(el.dataset.count);

    const span = $("span", el);

    if (!span || !Number.isFinite(target)) return;

    const counter = { value: 0 };

    gsap.to(counter, {

      value: target,
      duration: 2,
      ease: "power2.out",

      onUpdate: () => {

        span.textContent =
          Math.floor(counter.value).toLocaleString();

      }

    });

  };

  if (window.ScrollTrigger) {

    ScrollTrigger.create({

      trigger: ".stats",
      start: "top 75%",
      once: true,

      onEnter: () => {
        counters.forEach(animateCounter);
      }

    });

  } else {

    counters.forEach(animateCounter);

  }

}


/* ============================================================
   11. PRODUCT CARDS
   ============================================================ */

function initializeProductCards() {

  $$(".product-card").forEach(card => {

    const key = card.dataset.product;

    const button = $(".product-button", card);

    const imageLink = $(".product-image-link", card);

    if (button) {

      button.addEventListener("click", () => {

        selectProduct(key);

        safeScrollTo("#order");

      });

    }

    if (imageLink) {

      imageLink.addEventListener("click", () => {

        selectProduct(key);

      });

    }

  });

}


/* ============================================================
   12. PRODUCT SELECTION
   ============================================================ */

function initializeProductSelection() {

  const select = elements.productSelect;

  if (!select) return;

  select.addEventListener("change", () => {

    selectProduct(select.value);

  });

  if (select.value && getProduct(select.value)) {

    selectProduct(select.value);

  } else {

    selectProduct(
      Object.keys(IMAZIGHN.products)[0]
    );

  }

}


function selectProduct(productKey) {

  const product = getProduct(productKey);

  if (!product) return;

  if (elements.productSelect) {
    elements.productSelect.value = productKey;
  }

  updateProductPreview(product);

  updateSelectedProductCard(productKey);

  updateOrderSummary();

  document.dispatchEvent(
    new CustomEvent("imazighn:product-change", {
      detail: {
        key: productKey,
        product: product
      }
    })
  );

}


/* ============================================================
   13. PRODUCT PREVIEW
   ============================================================ */

function updateProductPreview(product) {

  if (elements.frontImage) {

    elements.frontImage.src = product.front;

    elements.frontImage.alt =
      `${product.name} - Front`;

  }

  if (elements.backImage) {

    elements.backImage.src = product.back;

    elements.backImage.alt =
      `${product.name} - Back`;

  }

}


/* ============================================================
   14. SELECTED PRODUCT CARD
   ============================================================ */

function updateSelectedProductCard(productKey) {

  $$(".product-card").forEach(card => {

    const selected =
      card.dataset.product === productKey;

    card.classList.toggle("selected", selected);

    const button = $(".product-button", card);

    if (button) {

      button.setAttribute(
        "aria-pressed",
        String(selected)
      );

    }

  });

}


/* ============================================================
   15. IMAGE FALLBACKS
   ============================================================ */

function initializeImageFallbacks() {

  $$("img").forEach(img => {

    img.addEventListener("error", () => {

      img.classList.add("image-unavailable");

      console.warn(
        "Image not found:",
        img.getAttribute("src")
      );

    });

  });

}


/* ============================================================
   16. ORDER FORM
   ============================================================ */

function initializeOrderForm() {

  const form = elements.orderForm;

  if (!form) return;

  const fields = [

    elements.productSelect,
    elements.sizeSelect,
    elements.genderSelect,
    elements.quantitySelect,

    elements.customerName,
    elements.customerPhone,
    elements.customerCity,
    elements.customerAddress,
    elements.customerNote

  ];

  fields.filter(Boolean).forEach(field => {

    field.addEventListener("change", updateOrderSummary);

    field.addEventListener("input", updateOrderSummary);

  });


  if (elements.customerPhone) {

    elements.customerPhone.addEventListener(
      "input",
      validateMoroccanPhone
    );

  }


  form.addEventListener("submit", event => {

    event.preventDefault();

    handleOrderSubmission();

  });


  /* FIELD FOCUS EFFECTS */

  $$(".form-group input, .form-group select, .form-group textarea")
    .forEach(field => {

      field.addEventListener("focus", () => {

        field.closest(".form-group")
          ?.classList.add("focused");

      });

      field.addEventListener("blur", () => {

        field.closest(".form-group")
          ?.classList.remove("focused");

      });

    });

}


/* ============================================================
   17. MOROCCAN PHONE VALIDATION
   ============================================================ */

function validateMoroccanPhone() {

  const field = elements.customerPhone;

  if (!field) return false;

  const digits = field.value.replace(/\D/g, "");

  const valid =
    /^(0[5-7]\d{8}|212[5-7]\d{8})$/.test(digits);

  field.setCustomValidity(

    valid || digits.length === 0
      ? ""
      : "أدخل رقم هاتف مغربي صحيحاً."

  );

  return valid;

}


/* ============================================================
   18. ORDER SUMMARY
   ============================================================ */

function updateOrderSummary() {

  const product = getSelectedProduct();

  const summary = elements.orderSummary;

  if (!summary) return;

  const size =
    elements.sizeSelect?.value || "—";

  const gender =
    elements.genderSelect?.value || "—";

  const quantity = Math.max(
    1,
    Number(elements.quantitySelect?.value || 1)
  );

  const productTotal = IMAZIGHN.price * quantity;

  const shipping = IMAZIGHN.shipping;

  const total = productTotal + shipping;

  setText(
    "#summaryProduct",
    product?.name || "لم يتم اختيار المنتج"
  );

  setText("#summarySize", size);

  setText("#summaryGender", gender);

  setText("#summaryQuantity", String(quantity));

  setText(
    "#summaryPrice",
    formatPrice(productTotal)
  );

  setText(
    "#summaryShipping",
    shipping === 0 ? "Included" : formatPrice(shipping)
  );

  setText(
    "#summaryTotal",
    formatPrice(total)
  );

}


/* ============================================================
   19. COLLECT ORDER DATA
   ============================================================ */

function collectOrderData() {

  const productKey =
    elements.productSelect?.value || "";

  const product = getProduct(productKey);

  const quantity = Math.max(
    1,
    Number(elements.quantitySelect?.value || 1)
  );

  const subtotal = IMAZIGHN.price * quantity;

  return {

    store: IMAZIGHN.name,

    product_key: productKey,

    product_name: product?.name || "",

    color: product?.color || "",

    logo: product?.logo || "",

    size: elements.sizeSelect?.value || "",

    gender: elements.genderSelect?.value || "",

    quantity: quantity,

    customer: {

      name: elements.customerName?.value.trim() || "",

      phone: elements.customerPhone?.value.trim() || "",

      city: elements.customerCity?.value.trim() || "",

      address: elements.customerAddress?.value.trim() || "",

      note: elements.customerNote?.value.trim() || ""

    },

    price: IMAZIGHN.price,

    subtotal: subtotal,

    shipping: IMAZIGHN.shipping,

    total: subtotal + IMAZIGHN.shipping,

    currency: IMAZIGHN.currency,

    created_at: new Date().toISOString()

  };

}


/* ============================================================
   20. ORDER VALIDATION
   ============================================================ */

function validateOrder(data) {

  const errors = [];

  if (!data.product_key || !getProduct(data.product_key)) {
    errors.push("Please select a hoodie design.");
  }

  if (!IMAZIGHN.sizes.includes(data.size)) {
    errors.push("Please select your size.");
  }

  if (!["men", "women"].includes(data.gender)) {
    errors.push("Please select your collection.");
  }

  if (
    !Number.isInteger(data.quantity) ||
    data.quantity < 1 ||
    data.quantity > 5
  ) {
    errors.push("Please select a valid quantity.");
  }

  if (data.customer.name.length < 3) {
    errors.push("Please enter your full name.");
  }

  const phone = data.customer.phone.replace(/\D/g, "");

  if (!/^(0[5-7]\d{8}|212[5-7]\d{8})$/.test(phone)) {
    errors.push("Please enter a valid Moroccan phone number.");
  }

  if (data.customer.city.length < 2) {
    errors.push("Please enter your city.");
  }

  if (data.customer.address.length < 5) {
    errors.push("Please enter your full delivery address.");
  }

  return errors;

}


/* ============================================================
   21. CREATE WHATSAPP MESSAGE
   ============================================================ */

function createWhatsAppMessage(data) {

  const message = [

    "🟢 *NEW ORDER — IMAZIGHN*",

    "━━━━━━━━━━━━━━━━━━",

    "*PRODUCT DETAILS*",

    `Product: ${data.product_name}`,

    `Color: ${data.color}`,

    `Logo: ${data.logo}`,

    `Size: ${data.size}`,

    `Collection: ${data.gender}`,

    `Quantity: ${data.quantity}`,

    "━━━━━━━━━━━━━━━━━━",

    "*CUSTOMER INFORMATION*",

    `Name: ${data.customer.name}`,

    `Phone: ${data.customer.phone}`,

    `City: ${data.customer.city}`,

    `Address: ${data.customer.address}`,

    `Notes: ${data.customer.note || "None"}`,

    "━━━━━━━━━━━━━━━━━━",

    "*PAYMENT SUMMARY*",

    `Unit price: ${formatPrice(data.price)}`,

    `Subtotal: ${formatPrice(data.subtotal)}`,

    `Delivery: ${
      data.shipping === 0
        ? "Included"
        : formatPrice(data.shipping)
    }`,

    `*TOTAL: ${formatPrice(data.total)}*`,

    "━━━━━━━━━━━━━━━━━━",

    "Thank you for choosing IMAZIGHN.",

    "Wear your roots. ⵣ"

  ];

  return message.join("\n");

}


/* ============================================================
   22. SEND ORDER TO WHATSAPP
   ============================================================ */

function openWhatsAppOrder(data) {

  const message = createWhatsAppMessage(data);

  const url =
    `https://wa.me/${IMAZIGHN.whatsapp}?text=${encodeURIComponent(message)}`;

  window.location.assign(url);

}


/* ============================================================
   23. ORDER CONFIRMATION
   ============================================================ */

function handleOrderSubmission() {

  const form = elements.orderForm;

  if (!form) return;

  /* Browser validation */

  if (!form.reportValidity()) return;

  /* Collect information */

  const data = collectOrderData();

  /* Validate information */

  const errors = validateOrder(data);

  if (errors.length) {

    alert(
      "Please correct the following:\n\n" +
      errors.join("\n")
    );

    return;

  }

  /* Confirmation details */

  const confirmation =

    "IMAZIGHN — ORDER CONFIRMATION\n\n" +

    "Product: " + data.product_name + "\n" +

    "Size: " + data.size + "\n" +

    "Quantity: " + data.quantity + "\n\n" +

    "Customer: " + data.customer.name + "\n" +

    "City: " + data.customer.city + "\n\n" +

    "Total: " + formatPrice(data.total) + "\n\n" +

    "Do you want to continue to WhatsApp and send this order?";


  const confirmed = window.confirm(confirmation);

  if (!confirmed) {

    return;

  }

  /* Continue to WhatsApp */

  openWhatsAppOrder(data);

}


/* ============================================================
   24. BUTTON INTERACTIONS
   ============================================================ */

function initializeButtons() {

  $$(".nav-cta, .arrow-pill, .product-button, .story-button")
    .forEach(button => {

      button.addEventListener("click", () => {

        if (
          !window.gsap ||
          window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches
        ) return;

        gsap.fromTo(

          button,

          { scale: 1 },

          {
            scale: 0.96,
            duration: 0.12,
            yoyo: true,
            repeat: 1,
            ease: "power2.inOut"
          }

        );

      });

    });


  /* HERO BUTTON */

  const heroButton = $(".arrow-pill");

  if (heroButton) {

    heroButton.addEventListener("click", () => {

      safeScrollTo("#collection");

    });

  }


  /* NAV BUTTON */

  const navButton = $(".nav-cta");

  if (navButton) {

    navButton.addEventListener("click", () => {

      safeScrollTo("#collection");

    });

  }


  /* STORY BUTTON */

  const storyButton = $(".story-button");

  if (storyButton) {

    storyButton.addEventListener("click", () => {

      safeScrollTo("#order");

    });

  }


  /* BIG TITLE HOVER */

  const bigResultsWrap = $(".big-results-wrap");

  if (bigResultsWrap && window.gsap) {

    bigResultsWrap.addEventListener("mouseenter", () => {

      gsap.to(".big-results .letter", {

        y: -8,
        duration: 0.5,
        stagger: 0.03,
        ease: "back.out(1.6)"

      });

    });

    bigResultsWrap.addEventListener("mouseleave", () => {

      gsap.to(".big-results .letter", {

        y: 0,
        duration: 0.6,
        stagger: 0.03,
        ease: "elastic.out(1, 0.6)"

      });

    });

  }

}


/* ============================================================
   25. GLOBAL STORE API
   ============================================================ */

window.IMAZIGHNStore = {

  products: IMAZIGHN.products,

  price: IMAZIGHN.price,

  selectProduct,

  getSelectedProduct,

  collectOrderData,

  updateOrderSummary,

  createWhatsAppMessage

};


/* ============================================================
   26. INITIALIZATION COMPLETE
   ============================================================ */

console.info(
  "%c IMAZIGHN STORE ",
  "background:#111;color:#fff;padding:8px 14px;font-weight:bold;"
);

console.info(
  "WhatsApp ordering system ready."
);
