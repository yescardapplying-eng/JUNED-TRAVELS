(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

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
    mobileDrawer.inert = !open;
    mobileDrawer.classList.toggle("is-open", open);
    mobileOverlay.classList.toggle("is-open", open);
  }
  if (mobileDrawer) mobileDrawer.inert = true;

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

  /* 2. Whole-Website Scroll-Based Reveal System & Genuine Counters */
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
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    revealItems.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        const delay = el.getAttribute("data-reveal-delay");
        if (delay) el.style.transitionDelay = delay + "ms";
        window.requestAnimationFrame(function () {
          el.classList.add("is-visible");
        });
      } else {
        observer.observe(el);
      }
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* 2b. Animated Counter for Genuine Verified Metrics ([data-counter]) */
  const counters = Array.from(document.querySelectorAll("[data-counter]"));
  if (!reducedMotion && "IntersectionObserver" in window && counters.length > 0) {
    const cObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          cObserver.unobserve(el);
          const target = parseInt(el.getAttribute("data-counter") || "0", 10);
          const suffix = el.getAttribute("data-counter-suffix") || "";
          if (!target || target <= 0) return;
          const start = performance.now();
          const dur = 850;
          function step(now) {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(eased * target) + suffix;
            if (p < 1) window.requestAnimationFrame(step);
          }
          window.requestAnimationFrame(step);
        });
      },
      { threshold: 0.25 }
    );
    counters.forEach(function (c) { cObserver.observe(c); });
  }

  /* 3. Desktop-Only Light Hero Parallax + Spring Magnetic Cursor & Card Tilt */
  if (!reducedMotion && finePointer) {
    // Subtle desktop hero parallax (landscape wide screen only)
    const heroBgImg = document.querySelector(".hero-media-bg img");
    if (heroBgImg) {
      let heroTick = false;
      window.addEventListener(
        "scroll",
        function () {
          if (window.innerWidth < 1024) {
            heroBgImg.style.transform = "";
            return;
          }
          if (!heroTick) {
            heroTick = true;
            window.requestAnimationFrame(function () {
              const offset = Math.min(window.scrollY * 0.12, 34);
              heroBgImg.style.transform = "translate3d(0, " + offset.toFixed(1) + "px, 0) scale(1.03)";
              heroTick = false;
            });
          }
        },
        { passive: true }
      );
    }

    // Cursor spotlight aura
    const aura = document.createElement("div");
    aura.className = "jt-mouse-aura";
    aura.setAttribute("aria-hidden", "true");
    document.body.appendChild(aura);

    let pointerX = -999;
    let pointerY = -999;
    let auraRaf = null;

    // Magnetic interactive targets (buttons max 8px, nav links max 4px, floating WA max 5px)
    const magneticItems = [];
    document.querySelectorAll(".btn").forEach(function (el) {
      magneticItems.push({ el: el, maxMove: 7, proximity: 26, tx: 0, ty: 0, cx: 0, cy: 0 });
    });
    document.querySelectorAll(".desktop-nav .nav-link").forEach(function (el) {
      magneticItems.push({ el: el, maxMove: 4, proximity: 20, tx: 0, ty: 0, cx: 0, cy: 0 });
    });
    document.querySelectorAll(".floating-wa").forEach(function (el) {
      magneticItems.push({ el: el, maxMove: 5, proximity: 28, tx: 0, ty: 0, cx: 0, cy: 0 });
    });

    let magRaf = null;
    function tickMagnet() {
      let moving = false;
      magneticItems.forEach(function (item) {
        const dx = item.tx - item.cx;
        const dy = item.ty - item.cy;
        if (Math.abs(dx) > 0.08 || Math.abs(dy) > 0.08) {
          item.cx += dx * 0.22;
          item.cy += dy * 0.22;
          item.el.classList.add("is-magnet-moving");
          item.el.style.transform =
            "translate3d(" + item.cx.toFixed(2) + "px, " + item.cy.toFixed(2) + "px, 0)";
          moving = true;
        } else if (item.tx === 0 && item.ty === 0 && (item.cx !== 0 || item.cy !== 0)) {
          item.cx = 0;
          item.cy = 0;
          item.el.classList.remove("is-magnet-moving");
          item.el.style.transform = "";
        }
      });
      magRaf = moving ? window.requestAnimationFrame(tickMagnet) : null;
    }

    document.addEventListener("mousemove", function (e) {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!aura.classList.contains("is-active")) aura.classList.add("is-active");
      if (auraRaf === null) {
        auraRaf = window.requestAnimationFrame(function () {
          aura.style.transform =
            "translate3d(" + (pointerX - 170) + "px, " + (pointerY - 170) + "px, 0)";
          auraRaf = null;
        });
      }

      let anyChanged = false;
      magneticItems.forEach(function (item) {
        const rect = item.el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const pad = item.proximity;
        const inZone =
          pointerX >= rect.left - pad &&
          pointerX <= rect.right + pad &&
          pointerY >= rect.top - pad &&
          pointerY <= rect.bottom + pad;
        if (inZone) {
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const rx = Math.max(-1, Math.min(1, (pointerX - cx) / (rect.width / 2 + pad)));
          const ry = Math.max(-1, Math.min(1, (pointerY - cy) / (rect.height / 2 + pad)));
          item.tx = rx * item.maxMove;
          item.ty = ry * item.maxMove;
          anyChanged = true;
        } else if (item.tx !== 0 || item.ty !== 0) {
          item.tx = 0;
          item.ty = 0;
          anyChanged = true;
        }
      });
      if (anyChanged && magRaf === null) {
        magRaf = window.requestAnimationFrame(tickMagnet);
      }
    });

    document.addEventListener("mouseleave", function () {
      aura.classList.remove("is-active");
      magneticItems.forEach(function (item) {
        item.tx = 0;
        item.ty = 0;
      });
      if (magRaf === null) magRaf = window.requestAnimationFrame(tickMagnet);
    });

    // Card subtle radial glow + 3D tilt
    document.querySelectorAll(".jt-card").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mx", ((x / rect.width) * 100).toFixed(1) + "%");
        card.style.setProperty("--my", ((y / rect.height) * 100).toFixed(1) + "%");
        card.style.setProperty("--rx", ((0.5 - y / rect.height) * 4.5).toFixed(2) + "deg");
        card.style.setProperty("--ry", ((x / rect.width - 0.5) * 4.5).toFixed(2) + "deg");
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

  /* 5. Multi-Angle Vehicle Gallery & Lightbox (/fleet/*.html) */
  const vehGallery = document.getElementById("vehicle-gallery");
  if (vehGallery) {
    const stageBtn = document.getElementById("vehicle-stage-btn");
    const stageImg = document.getElementById("vehicle-stage-img");
    const stageCap = document.getElementById("vehicle-stage-caption");
    const thumbs = Array.from(vehGallery.querySelectorAll(".vehicle-thumb-btn"));
    const lightbox = document.getElementById("vehicle-lightbox");
    const lbImg = document.getElementById("veh-lb-img");
    const lbTitle = document.getElementById("veh-lb-title");
    const lbCaption = document.getElementById("veh-lb-caption");
    const lbCount = document.getElementById("veh-lb-count");
    const lbClose = document.getElementById("veh-lb-close");
    const lbPrev = document.getElementById("veh-lb-prev");
    const lbNext = document.getElementById("veh-lb-next");

    let activeIdx = 0;
    let touchX = null;

    function selectAngle(idx) {
      if (thumbs.length === 0) return;
      activeIdx = (idx + thumbs.length) % thumbs.length;
      const t = thumbs[activeIdx];
      thumbs.forEach(function (btn, i) {
        btn.classList.toggle("is-active", i === activeIdx);
      });
      const src = t.getAttribute("data-src") || "";
      const label = t.getAttribute("data-label") || "";
      const alt = t.getAttribute("data-alt") || "";
      if (stageImg) {
        stageImg.src = src;
        stageImg.alt = alt;
      }
      if (stageCap) stageCap.textContent = label;
      if (lbImg) {
        lbImg.src = src;
        lbImg.alt = alt;
      }
      if (lbCaption) lbCaption.textContent = label;
      if (lbCount) lbCount.textContent = activeIdx + 1 + " / " + thumbs.length;
    }

    thumbs.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        selectAngle(i);
      });
    });

    if (stageBtn && lightbox) {
      stageBtn.addEventListener("click", function () {
        selectAngle(activeIdx);
        lightbox.classList.add("is-open");
        if (lbTitle) lbTitle.textContent = stageBtn.getAttribute("data-model") || "Vehicle Gallery";
        if (lbClose) lbClose.focus();
      });
    }

    function closeVehLb() {
      if (lightbox) lightbox.classList.remove("is-open");
      if (stageBtn) stageBtn.focus();
    }

    if (lbClose) lbClose.addEventListener("click", closeVehLb);
    if (lbPrev) lbPrev.addEventListener("click", function () { selectAngle(activeIdx - 1); });
    if (lbNext) lbNext.addEventListener("click", function () { selectAngle(activeIdx + 1); });

    if (lightbox) {
      lightbox.addEventListener("touchstart", function (e) {
        touchX = e.touches[0] ? e.touches[0].clientX : null;
      }, { passive: true });
      lightbox.addEventListener("touchend", function (e) {
        if (touchX === null || !e.changedTouches[0]) return;
        const diff = touchX - e.changedTouches[0].clientX;
        if (diff > 40) selectAngle(activeIdx + 1);
        else if (diff < -40) selectAngle(activeIdx - 1);
        touchX = null;
      }, { passive: true });
    }

    document.addEventListener("keydown", function (e) {
      if (!lightbox || !lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeVehLb();
      else if (e.key === "ArrowLeft") selectAngle(activeIdx - 1);
      else if (e.key === "ArrowRight") selectAngle(activeIdx + 1);
    });
  }

  /* 6. Gallery Page Filter & Accessible Lightbox */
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

    if (lightbox) {
      let galTouchX = null;
      lightbox.addEventListener("touchstart", function (e) {
        galTouchX = e.touches[0] ? e.touches[0].clientX : null;
      }, { passive: true });
      lightbox.addEventListener("touchend", function (e) {
        if (galTouchX === null || !e.changedTouches[0]) return;
        const diff = galTouchX - e.changedTouches[0].clientX;
        if (diff > 40) updateLightbox(lbIndex + 1);
        else if (diff < -40) updateLightbox(lbIndex - 1);
        galTouchX = null;
      }, { passive: true });
    }

    document.addEventListener("keydown", function (e) {
      if (!lightbox || !lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") updateLightbox(lbIndex - 1);
      else if (e.key === "ArrowRight") updateLightbox(lbIndex + 1);
    });
  }

  /* 7. Area Directory Search & Zone Filter (/locations) */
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

  /* 8. Optional Google Reviews Fetch (graceful hide when pending) */
  const reviewsContainer = document.getElementById("google-reviews-mount");
  if (reviewsContainer) {
    fetch("/api/reviews.php")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || !Array.isArray(data.reviews) || data.reviews.length === 0) return;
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
      .catch(function () {});
  }
})();
