(function () {
  window.OYA = window.OYA || {};

  const state = {
    filter: "todos",
    selectedTaste: "Dulce y frutal",
    bag: [],
    wonPrize: null
  };

  function formatCOP(val) {
    return "$" + Number(val).toLocaleString("es-CO");
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupScrollProgress();
    renderScrollySteps();
    setupRevealObserver();
    setupLeadForm();
    setupSoundToggle();
    renderCatalog();
    setupCatalogFilters();
    setupCatalogCarousel();
    setupFloatingBag();
    setupLeadsModal();
    window.OYA.Wheel.init();
    window.OYA.Leads.updateBadge();
  });

  /* 1. Barra de progreso de scroll */
  function setupScrollProgress() {
    const bar = document.getElementById("scroll-progress");
    if (!bar) return;
    window.addEventListener("scroll", () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      bar.style.width = pct.toFixed(1) + "%";
    }, { passive: true });
  }

  /* 2. Scrollytelling sensorial en 3 pasos */
  function renderScrollySteps() {
    const list = document.getElementById("scrolly-steps-list");
    const stickyDots = document.getElementById("sticky-dots");
    if (!list) return;

    const steps = window.OYA.SCROLLY_STEPS;
    list.innerHTML = steps.map((step, idx) => `
      <article class="step-card reveal ${idx === 0 ? "is-active" : ""}" data-step-index="${idx}">
        <div class="step-card-media">
          <img src="${step.image}" alt="${step.alt}" loading="lazy" />
          <span class="step-number-pill">PASO ${step.num} / 03</span>
        </div>
        <div class="step-card-body">
          <div class="step-kicker"><span>${step.icon}</span><span>${step.kicker}</span></div>
          <h3>${step.title}</h3>
          <p>${step.copy}</p>
          <div class="step-mini-chips">
            ${step.chips.map((c) => `<span>${c}</span>`).join("")}
          </div>
        </div>
      </article>
    `).join("");

    if (stickyDots) {
      stickyDots.innerHTML = steps.map((_, idx) =>
        `<span class="sticky-dot ${idx === 0 ? "active" : ""}" data-dot-index="${idx}"></span>`
      ).join("");
    }

    const cards = Array.from(list.querySelectorAll(".step-card"));
    const stepObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = Number(entry.target.dataset.stepIndex);
          activateStep(idx, cards);
        }
      });
    }, {
      rootMargin: "-35% 0px -40% 0px",
      threshold: 0.1
    });

    cards.forEach((card) => stepObserver.observe(card));
  }

  function activateStep(idx, cards) {
    const step = window.OYA.SCROLLY_STEPS[idx];
    if (!step) return;

    cards.forEach((c, i) => c.classList.toggle("is-active", i === idx));

    const stickyImg = document.getElementById("sticky-stage-img");
    const stickyTitle = document.getElementById("sticky-stage-title");
    const stickyKicker = document.getElementById("sticky-stage-kicker");
    const dots = document.querySelectorAll(".sticky-dot");

    if (stickyImg && stickyImg.dataset.activeIdx !== String(idx)) {
      stickyImg.style.opacity = "0.25";
      setTimeout(() => {
        stickyImg.src = step.image;
        stickyImg.alt = step.alt;
        stickyImg.dataset.activeIdx = String(idx);
        stickyImg.style.opacity = "1";
      }, 150);
    }
    if (stickyTitle) stickyTitle.textContent = step.title;
    if (stickyKicker) stickyKicker.textContent = `${step.icon} Paso ${step.num} · ${step.kicker}`;
    dots.forEach((d, i) => d.classList.toggle("active", i === idx));
  }

  /* 3. Reveal suave general */
  function setupRevealObserver() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    items.forEach((el) => obs.observe(el));
  }

  /* 4. Formulario de captación y desbloqueo de ruleta */
  function setupLeadForm() {
    const tasteButtons = document.querySelectorAll(".taste-pill");
    const form = document.getElementById("lead-capture-form");
    const errBox = document.getElementById("lead-form-error");
    const unlockedBanner = document.getElementById("unlocked-banner");
    const unlockedText = document.getElementById("unlocked-text");
    const editBtn = document.getElementById("btn-edit-lead");

    tasteButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        tasteButtons.forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        state.selectedTaste = btn.dataset.taste;
      });
    });

    if (editBtn) {
      editBtn.addEventListener("click", () => {
        if (form) form.style.display = "block";
        if (unlockedBanner) unlockedBanner.classList.remove("show");
      });
    }

    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (errBox) errBox.classList.remove("show");

      const name = (document.getElementById("lead-name").value || "").trim();
      const contact = (document.getElementById("lead-contact").value || "").trim();
      const optIn = Boolean(document.getElementById("lead-optin").checked);

      if (name.length < 2) {
        if (errBox) {
          errBox.textContent = "Cuéntanos tu nombre para personalizar tu premio.";
          errBox.classList.add("show");
        }
        return;
      }

      if (contact.length < 5) {
        if (errBox) {
          errBox.textContent = "Déjanos tu WhatsApp o correo para enviarte el cupón.";
          errBox.classList.add("show");
        }
        return;
      }

      const saved = window.OYA.Leads.addLead({
        name,
        contact,
        taste: state.selectedTaste,
        optIn
      });

      window.OYA.Wheel.setUnlocked(saved);

      if (unlockedText) {
        unlockedText.textContent = `¡Registrado, ${name.split(" ")[0]}! Gusto: ${state.selectedTaste}.`;
      }
      if (unlockedBanner) unlockedBanner.classList.add("show");
      form.style.display = "none";

      const wheelWrap = document.getElementById("wheel-stage");
      if (wheelWrap && window.innerWidth < 900) {
        wheelWrap.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      setTimeout(() => {
        window.OYA.Wheel.spin();
      }, 320);
    });
  }

  /* 5. Toggle de sonido */
  function setupSoundToggle() {
    const btn = document.getElementById("sound-toggle-btn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const muted = window.OYA.Audio.toggleMute();
      btn.textContent = muted ? "🔇 Silencio" : "🔊 Sonido ON";
      btn.setAttribute("aria-pressed", String(!muted));
    });
  }

  /* 6. Catálogo Express Deslizable Sin Marco (4:5) */
  let updateCatalogScrollUI = function () {};

  function setupCatalogFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    const grid = document.getElementById("express-catalog-grid");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.filter = btn.dataset.filter;
        renderCatalog();
        if (grid) {
          grid.scrollTo({ left: 0, behavior: "smooth" });
        }
      });
    });
  }

  function setupCatalogCarousel() {
    const grid = document.getElementById("express-catalog-grid");
    const prevBtn = document.getElementById("catalog-prev");
    const nextBtn = document.getElementById("catalog-next");
    const scrollBar = document.getElementById("catalog-scroll-bar");
    if (!grid) return;

    updateCatalogScrollUI = () => {
      const maxScroll = Math.max(0, grid.scrollWidth - grid.clientWidth);
      const current = grid.scrollLeft;

      if (prevBtn) prevBtn.disabled = current <= 2;
      if (nextBtn) nextBtn.disabled = maxScroll <= 2 || current >= maxScroll - 2;

      if (scrollBar) {
        if (maxScroll <= 2) {
          scrollBar.style.width = "100%";
          scrollBar.style.transform = "translateX(0)";
        } else {
          const trackWidth = scrollBar.parentElement ? scrollBar.parentElement.clientWidth : 240;
          const visibleRatio = Math.max(0.2, Math.min(1, grid.clientWidth / grid.scrollWidth));
          const thumbWidth = Math.round(trackWidth * visibleRatio);
          const progress = current / maxScroll;
          const maxOffset = Math.max(0, trackWidth - thumbWidth);
          scrollBar.style.width = `${thumbWidth}px`;
          scrollBar.style.transform = `translateX(${(progress * maxOffset).toFixed(1)}px)`;
        }
      }
    };

    const scrollByCard = (dir) => {
      const card = grid.querySelector(".express-card");
      const styles = window.getComputedStyle(grid);
      const gap = parseFloat(styles.columnGap || styles.gap || "20") || 20;
      const step = card ? card.getBoundingClientRect().width + gap : 300;
      grid.scrollBy({ left: dir * step, behavior: "smooth" });
    };

    if (prevBtn) prevBtn.addEventListener("click", () => scrollByCard(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => scrollByCard(1));

    grid.addEventListener("scroll", updateCatalogScrollUI, { passive: true });
    window.addEventListener("resize", updateCatalogScrollUI, { passive: true });

    // Drag-to-scroll fluido con mouse en escritorio
    let isPointerDown = false;
    let startX = 0;
    let startScrollLeft = 0;
    let movedDistance = 0;

    grid.addEventListener("mousedown", (e) => {
      if (e.button !== 0 || e.target.closest("button, a")) return;
      isPointerDown = true;
      movedDistance = 0;
      startX = e.pageX;
      startScrollLeft = grid.scrollLeft;
      grid.classList.add("is-dragging");
    });

    window.addEventListener("mousemove", (e) => {
      if (!isPointerDown) return;
      const dx = e.pageX - startX;
      movedDistance = Math.max(movedDistance, Math.abs(dx));
      grid.scrollLeft = startScrollLeft - dx;
    });

    const stopDragging = () => {
      if (!isPointerDown) return;
      isPointerDown = false;
      grid.classList.remove("is-dragging");
    };

    window.addEventListener("mouseup", stopDragging);
    grid.addEventListener("mouseleave", stopDragging);

    grid.addEventListener("click", (e) => {
      if (movedDistance > 6) {
        e.preventDefault();
        e.stopPropagation();
        movedDistance = 0;
      }
    }, true);

    updateCatalogScrollUI();
  }

  function renderCatalog() {
    const grid = document.getElementById("express-catalog-grid");
    if (!grid) return;

    const items = window.OYA.CATALOG.filter((item) => {
      return state.filter === "todos" || item.category === state.filter;
    });

    grid.innerHTML = items.map((item, idx) => {
      const first = item.variants[0];
      const hasMulti = item.variants.length > 1;
      const delay = Math.min(idx * 45, 270);
      return `
        <article class="express-card" data-product-id="${item.id}" data-selected-idx="0" style="animation-delay: ${delay}ms">
          <div class="express-img-wrap">
            <img src="${item.image}" alt="${item.name}" loading="lazy" />
            <span class="express-cat-badge">${item.catLabel}</span>
          </div>
          <div class="express-body">
            <h3 class="express-title">${item.name}</h3>
            <p class="express-spark">${item.spark}</p>
            ${hasMulti ? `
              <div class="variant-pills">
                ${item.variants.map((v, vIdx) => `
                  <button type="button" class="variant-pill ${vIdx === 0 ? "active" : ""}" data-variant-idx="${vIdx}">
                    ${v.label}
                  </button>
                `).join("")}
              </div>
            ` : ""}
            <div class="express-footer">
              <div class="express-price-row">
                <span class="express-price">${formatCOP(first.price)}</span>
                <span class="express-size-tag">${first.label}</span>
              </div>
              <div class="express-btn-row">
                <button type="button" class="btn-quick-order" data-action="quick-order">
                  Pedir rápido →
                </button>
                <button type="button" class="btn-add-bag" data-action="add-bag" title="Agregar a bolsa rápida" aria-label="Agregar ${item.name} a la bolsa">
                  +
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    // Bind card interactions
    grid.querySelectorAll(".express-card").forEach((card) => {
      const prodId = card.dataset.productId;
      const product = window.OYA.CATALOG.find((p) => p.id === prodId);
      if (!product) return;

      card.querySelectorAll(".variant-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          const vIdx = Number(pill.dataset.variantIdx);
          card.dataset.selectedIdx = String(vIdx);
          card.querySelectorAll(".variant-pill").forEach((p) => p.classList.remove("active"));
          pill.classList.add("active");

          const chosen = product.variants[vIdx];
          card.querySelector(".express-price").textContent = formatCOP(chosen.price);
          card.querySelector(".express-size-tag").textContent = chosen.label;
        });
      });

      card.querySelector('[data-action="quick-order"]').addEventListener("click", () => {
        const vIdx = Number(card.dataset.selectedIdx || 0);
        const chosen = product.variants[vIdx];
        openWhatsAppSingleOrder(product, chosen);
      });

      card.querySelector('[data-action="add-bag"]').addEventListener("click", (e) => {
        const vIdx = Number(card.dataset.selectedIdx || 0);
        const chosen = product.variants[vIdx];
        addToBag(product, chosen);
        const btn = e.currentTarget;
        btn.textContent = "✓";
        setTimeout(() => { btn.textContent = "+"; }, 700);
      });
    });

    requestAnimationFrame(() => updateCatalogScrollUI());
  }

  function openWhatsAppSingleOrder(product, variant) {
    const couponLine = state.wonPrize
      ? `%0A🎁 *Cupón ruleta:* ${encodeURIComponent(state.wonPrize.code)} (${encodeURIComponent(state.wonPrize.segment.shortLabel)})`
      : "";
    const text =
      `¡Hola Origen y Alquimia! ☕ Quiero hacer un pedido rápido:%0A` +
      `• *Producto:* ${encodeURIComponent(product.name)} (${encodeURIComponent(variant.label)})%0A` +
      `• *Precio:* ${encodeURIComponent(formatCOP(variant.price))} COP` +
      couponLine +
      `%0A¿Me confirmas disponibilidad / entrega? ✨`;

    window.open(`https://wa.me/${window.OYA.WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener");
  }

  /* 7. Bolsa rápida flotante */
  function addToBag(product, variant) {
    const key = `${product.id}_${variant.label}`;
    const existing = state.bag.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.bag.push({
        key,
        name: product.name,
        label: variant.label,
        price: variant.price,
        qty: 1
      });
    }
    updateFloatingBagUI();
  }

  function setupFloatingBag() {
    const clearBtn = document.getElementById("bag-clear-btn");
    const waBtn = document.getElementById("bag-wa-btn");

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.bag = [];
        updateFloatingBagUI();
      });
    }

    if (waBtn) {
      waBtn.addEventListener("click", () => {
        if (state.bag.length === 0) return;
        const lines = state.bag.map((item) =>
          encodeURIComponent(`• ${item.qty}x ${item.name} (${item.label}) — ${formatCOP(item.price * item.qty)}`)
        ).join("%0A");
        const total = state.bag.reduce((sum, item) => sum + item.price * item.qty, 0);
        const couponLine = state.wonPrize
          ? `%0A🎁 *Cupón ruleta:* ${encodeURIComponent(state.wonPrize.code)} (${encodeURIComponent(state.wonPrize.segment.shortLabel)})`
          : "";

        const msg =
          `¡Hola Origen y Alquimia! 🛒 Aquí está mi pedido rápido:%0A${lines}%0A` +
          `*Total estimado:* ${encodeURIComponent(formatCOP(total))} COP` +
          couponLine;

        window.open(`https://wa.me/${window.OYA.WHATSAPP_NUMBER}?text=${msg}`, "_blank", "noopener");
      });
    }
  }

  function updateFloatingBagUI() {
    const bar = document.getElementById("floating-bag");
    const countEl = document.getElementById("bag-count-label");
    const totalEl = document.getElementById("bag-total-label");
    if (!bar) return;

    const totalQty = state.bag.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = state.bag.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (totalQty > 0) {
      bar.classList.add("visible");
      if (countEl) countEl.textContent = `${totalQty} ${totalQty === 1 ? "producto" : "productos"} en tu ritual`;
      if (totalEl) totalEl.textContent = formatCOP(totalPrice) + " COP";
    } else {
      bar.classList.remove("visible");
    }
  }

  /* 8. Modal de validación de Leads para el Stand */
  function setupLeadsModal() {
    const openBtn = document.getElementById("open-leads-modal");
    const backdrop = document.getElementById("leads-modal-backdrop");
    const closeBtn = document.getElementById("close-leads-modal");
    const seedBtn = document.getElementById("btn-seed-lead");
    const csvBtn = document.getElementById("btn-export-csv");
    const jsonBtn = document.getElementById("btn-export-json");
    const clearBtn = document.getElementById("btn-clear-leads");

    if (openBtn && backdrop) {
      openBtn.addEventListener("click", () => {
        window.OYA.Leads.renderModalList();
        backdrop.classList.add("open");
      });
    }

    if (closeBtn && backdrop) {
      closeBtn.addEventListener("click", () => backdrop.classList.remove("open"));
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.classList.remove("open");
      });
    }

    if (seedBtn) {
      seedBtn.addEventListener("click", () => {
        window.OYA.Leads.seedDemoLead();
        window.OYA.Leads.renderModalList();
      });
    }

    if (csvBtn) csvBtn.addEventListener("click", () => window.OYA.Leads.exportCSV());
    if (jsonBtn) jsonBtn.addEventListener("click", () => window.OYA.Leads.exportJSON());
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        window.OYA.Leads.clearLeads();
        window.OYA.Leads.renderModalList();
      });
    }
  }

  window.OYA.App = {
    onPrizeWon: function (prize) {
      state.wonPrize = prize;
    }
  };
})();
