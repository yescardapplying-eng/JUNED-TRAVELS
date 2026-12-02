(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;

  /* 1. Fixed Header Scroll State & Dropdowns + Contained Mobile Drawer */
  const header = document.getElementById("site-header");
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileOverlay = document.getElementById("mobile-drawer-overlay");

  function syncHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 16) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  }
  syncHeaderScroll();
  window.addEventListener("scroll", syncHeaderScroll, { passive: true });

  function setMobileMenu(open) {
    if (!mobileToggle || !mobileDrawer || !mobileOverlay) return;
    mobileToggle.setAttribute("aria-expanded", open ? "true" : "false");
    mobileDrawer.setAttribute("aria-hidden", open ? "false" : "true");
    mobileDrawer.classList.toggle("is-open", open);
    mobileOverlay.classList.toggle("is-open", open);
  }

  if (mobileToggle) {
    mobileToggle.addEventListener("click", function () {
      const isOpen = mobileToggle.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });
  }
  if (mobileOverlay) {
    mobileOverlay.addEventListener("click", function () {
      setMobileMenu(false);
    });
  }

  // Mobile accordions inside drawer
  document.querySelectorAll("[data-mobile-accordion]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const targetId = btn.getAttribute("data-mobile-accordion");
      const panel = targetId ? document.getElementById(targetId) : null;
      if (!panel) return;
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", expanded ? "false" : "true");
      panel.classList.toggle("is-open", !expanded);
    });
  });

  // Desktop dropdown keyboard/click toggle + Escape & click-outside dismissal
  const dropdowns = Array.from(document.querySelectorAll(".nav-dropdown"));
  dropdowns.forEach(function (dd) {
    const trigger = dd.querySelector("button");
    if (!trigger) return;
    trigger.addEventListener("click", function (e) {
      e.stopPropagation();
      const willOpen = !dd.classList.contains("is-open");
      dropdowns.forEach(function (other) {
        other.classList.remove("is-open");
        const t = other.querySelector("button");
        if (t) t.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        dd.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  document.addEventListener("click", function (e) {
    if (!header || !header.contains(e.target)) {
      dropdowns.forEach(function (dd) {
        dd.classList.remove("is-open");
        const t = dd.querySelector("button");
        if (t) t.setAttribute("aria-expanded", "false");
      });
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      setMobileMenu(false);
      dropdowns.forEach(function (dd) {
        dd.classList.remove("is-open");
        const t = dd.querySelector("button");
        if (t) t.setAttribute("aria-expanded", "false");
      });
    }
  });

  /* 2. Progressive Scroll-Delay Reveal System (Entire Website) */
  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
  if (!reducedMotion && "IntersectionObserver" in window && revealItems.length > 0) {
    document.documentElement.classList.add("jt-reveal-ready");
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = el.getAttribute("data-reveal-delay");
            if (delay) {
              el.style.transitionDelay = delay + "ms";
            }
            el.classList.add("is-visible");
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -28px 0px" }
    );

    revealItems.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* 3. Whole-Website Interactive Mouse Aura & Card 3D Tilt */
  if (!reducedMotion && !isTouch) {
    const aura = document.createElement("div");
    aura.className = "jt-mouse-aura";
    aura.setAttribute("aria-hidden", "true");
    document.body.appendChild(aura);

    let rafId = null;
    let pointerX = -999;
    let pointerY = -999;

    document.addEventListener("mousemove", function (e) {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!aura.classList.contains("is-active")) {
        aura.classList.add("is-active");
      }
      if (rafId === null) {
        rafId = window.requestAnimationFrame(function () {
          aura.style.transform =
            "translate3d(" + (pointerX - 170) + "px, " + (pointerY - 170) + "px, 0)";
          rafId = null;
        });
      }
    });

    document.addEventListener("mouseleave", function () {
      aura.classList.remove("is-active");
    });

    document.querySelectorAll(".jt-card").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = (x / rect.width) * 100;
        const py = (y / rect.height) * 100;
        const rx = ((0.5 - y / rect.height) * 5).toFixed(2) + "deg";
        const ry = ((x / rect.width - 0.5) * 5).toFixed(2) + "deg";
        card.style.setProperty("--mx", px.toFixed(1) + "%");
        card.style.setProperty("--my", py.toFixed(1) + "%");
        card.style.setProperty("--rx", rx);
        card.style.setProperty("--ry", ry);
      });
      card.addEventListener("mouseleave", function () {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* 4. Sequential Single-Open FAQ Accordion (close 280ms -> open next) */
  document.querySelectorAll("[data-faq-group]").forEach(function (group) {
    const items = Array.from(group.querySelectorAll(".faq-item"));
    let activeTimer = null;

    items.forEach(function (item) {
      const btn = item.querySelector(".faq-trigger");
      if (!btn) return;
      btn.addEventListener("click", function () {
        if (activeTimer !== null) {
          window.clearTimeout(activeTimer);
          activeTimer = null;
        }
        const wasOpen = item.classList.contains("is-open");
        const openSibling = items.find(function (other) {
          return other !== item && other.classList.contains("is-open");
        });

        if (wasOpen) {
          item.classList.remove("is-open");
          btn.setAttribute("aria-expanded", "false");
          return;
        }

        if (openSibling && !reducedMotion) {
          openSibling.classList.remove("is-open");
          const sBtn = openSibling.querySelector(".faq-trigger");
          if (sBtn) sBtn.setAttribute("aria-expanded", "false");

          activeTimer = window.setTimeout(function () {
            item.classList.add("is-open");
            btn.setAttribute("aria-expanded", "true");
            activeTimer = null;
          }, 280);
        } else {
          items.forEach(function (it) {
            it.classList.remove("is-open");
            const b = it.querySelector(".faq-trigger");
            if (b) b.setAttribute("aria-expanded", "false");
          });
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  });

  /* 5. Gallery Filter & Accessible Lightbox */
  const galleryRoot = document.getElementById("gallery-root");
  if (galleryRoot) {
    const tabs = Array.from(galleryRoot.querySelectorAll("[data-gallery-filter]"));
    const cards = Array.from(galleryRoot.querySelectorAll("[data-gallery-card]"));
    const lightbox = document.getElementById("gallery-lightbox");
    const lbImg = document.getElementById("lb-img");
    const lbTitle = document.getElementById("lb-title");
    const lbCaption = document.getElementById("lb-caption");
    const lbCount = document.getElementById("lb-count");
    const lbClose = document.getElementById("lb-close");
    const lbPrev = document.getElementById("lb-prev");
    const lbNext = document.getElementById("lb-next");

    let currentList = cards.slice();
    let lbIndex = -1;
    let lastTrigger = null;

    function updateLightbox(index) {
      if (!lightbox || !lbImg || currentList.length === 0) return;
      lbIndex = (index + currentList.length) % currentList.length;
      const card = currentList[lbIndex];
      lbImg.src = card.getAttribute("data-img") || "";
      lbImg.alt = card.getAttribute("data-alt") || "";
      if (lbTitle) lbTitle.textContent = card.getAttribute("data-title") || "";
      if (lbCaption) lbCaption.textContent = card.getAttribute("data-caption") || "";
      if (lbCount) lbCount.textContent = lbIndex + 1 + " / " + currentList.length;
    }

    function openLightbox(card, triggerEl) {
      lastTrigger = triggerEl;
      const idx = currentList.indexOf(card);
      updateLightbox(idx >= 0 ? idx : 0);
      if (lightbox) {
        lightbox.classList.add("is-open");
        if (lbClose) lbClose.focus();
      }
    }

    function closeLightbox() {
      if (lightbox) lightbox.classList.remove("is-open");
      lbIndex = -1;
      if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const cat = tab.getAttribute("data-gallery-filter") || "All";
        tabs.forEach(function (t) {
          t.classList.toggle("is-active", t === tab);
          t.setAttribute("aria-selected", t === tab ? "true" : "false");
        });
        currentList = [];
        cards.forEach(function (c) {
          const match = cat === "All" || c.getAttribute("data-category") === cat;
          c.style.display = match ? "" : "none";
          if (match) currentList.push(c);
        });
      });
    });

    cards.forEach(function (card) {
      const btn = card.querySelector("[data-open-lightbox]");
      if (btn) {
        btn.addEventListener("click", function () {
          openLightbox(card, btn);
        });
      }
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", function () { updateLightbox(lbIndex - 1); });
    if (lbNext) lbNext.addEventListener("click", function () { updateLightbox(lbIndex + 1); });

    document.addEventListener("keydown", function (e) {
      if (!lightbox || !lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") updateLightbox(lbIndex - 1);
      else if (e.key === "ArrowRight") updateLightbox(lbIndex + 1);
    });
  }

  /* 6. Area Directory Search & Zone Filter (/locations) */
  const areaSearch = document.getElementById("area-search-input");
  const areaZoneBtns = Array.from(document.querySelectorAll("[data-area-zone]"));
  const areaCards = Array.from(document.querySelectorAll("[data-area-card]"));
  const areaEmpty = document.getElementById("area-empty-state");

  if (areaSearch && areaCards.length > 0) {
    let activeZone = "All Zones";
    function filterAreas() {
      const q = areaSearch.value.trim().toLowerCase();
      let shown = 0;
      areaCards.forEach(function (card) {
        const name = (card.getAttribute("data-area-name") || "").toLowerCase();
        const zone = card.getAttribute("data-area-card") || "";
        const ok = (activeZone === "All Zones" || zone === activeZone) && (!q || name.indexOf(q) !== -1);
        card.style.display = ok ? "" : "none";
        if (ok) shown++;
      });
      if (areaEmpty) areaEmpty.style.display = shown === 0 ? "block" : "none";
    }
    areaSearch.addEventListener("input", filterAreas);
    areaZoneBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeZone = btn.getAttribute("data-area-zone") || "All Zones";
        areaZoneBtns.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        filterAreas();
      });
    });
  }

  /* 7. Lazy Map Load on /contact */
  const loadMapBtn = document.getElementById("load-interactive-map");
  const mapPreviewBox = document.getElementById("map-preview-box");
  const mapFrameBox = document.getElementById("map-frame-box");
  const mapIframe = document.getElementById("map-iframe");
  if (loadMapBtn && mapPreviewBox && mapFrameBox && mapIframe) {
    loadMapBtn.addEventListener("click", function () {
      const src = mapIframe.getAttribute("data-src");
      if (src) mapIframe.setAttribute("src", src);
      mapPreviewBox.style.display = "none";
      mapFrameBox.style.display = "block";
    });
  }

  /* 8. Optional Google Reviews Fetch (graceful hide when pending) */
  const reviewsContainer = document.getElementById("google-reviews-mount");
  if (reviewsContainer) {
    fetch("/api/reviews.php")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || !Array.isArray(data.reviews) || data.reviews.length === 0) {
          return;
        }
        reviewsContainer.hidden = false;
        const grid = reviewsContainer.querySelector("[data-reviews-grid]");
        if (!grid) return;
        data.reviews.slice(0, 8).forEach(function (rev) {
          const card = document.createElement("article");
          card.className = "jt-card";
          const body = document.createElement("div");
          body.className = "jt-card-body";
          const stars = document.createElement("p");
          stars.className = "eyebrow";
          stars.textContent = "★".repeat(Math.max(1, Math.min(5, Number(rev.rating || 5)))) + " • " + (rev.relativeTimeDescription || "");
          const text = document.createElement("p");
          text.textContent = rev.text || "";
          const author = document.createElement("p");
          author.style.fontWeight = "800";
          author.style.marginTop = "12px";
          author.textContent = rev.authorName || "Google User";
          body.appendChild(stars);
          body.appendChild(text);
          body.appendChild(author);
          card.appendChild(body);
          grid.appendChild(card);
        });
      })
      .catch(function () {
        // Silent fallback on static hosting without PHP
      });
  }
})();
