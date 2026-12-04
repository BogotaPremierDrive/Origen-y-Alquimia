(function () {
  window.OYA = window.OYA || {};

  let canvas, ctx, pointerEl, spinBtn, lockHint;
  let currentAngle = -Math.PI / 2; // Comienza apuntando arriba
  let isSpinning = false;
  let unlocked = false;
  let activeLead = null;
  let lastPrize = null;

  function init() {
    canvas = document.getElementById("wheel-canvas");
    pointerEl = document.getElementById("wheel-pointer");
    spinBtn = document.getElementById("wheel-spin-btn");
    lockHint = document.getElementById("wheel-lock-hint");
    if (!canvas) return;

    ctx = canvas.getContext("2d");
    drawWheel();
    window.addEventListener("resize", drawWheel);

    spinBtn.addEventListener("click", () => {
      if (!unlocked) {
        const nameInput = document.getElementById("lead-name");
        if (nameInput) {
          nameInput.scrollIntoView({ behavior: "smooth", block: "center" });
          setTimeout(() => nameInput.focus(), 350);
        }
        showFormError("Primero deja tu nombre, contacto y gusto favorito para girar.");
        return;
      }
      spin();
    });
  }

  function showFormError(msg) {
    const err = document.getElementById("lead-form-error");
    if (!err) return;
    err.textContent = msg;
    err.classList.add("show");
  }

  function setUnlocked(lead) {
    unlocked = true;
    activeLead = lead;
    if (spinBtn) spinBtn.disabled = false;
    if (lockHint) {
      lockHint.textContent = `¡Listo, ${lead.name.split(" ")[0]}! Toca "¡GIRAR!" para probar suerte.`;
    }
  }

  function drawWheel() {
    if (!canvas || !ctx) return;
    const segments = window.OYA.WHEEL_SEGMENTS;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = canvas.clientWidth || 380;

    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = size / 2;
    const cy = size / 2;
    const radius = size / 2 - 12;
    const slice = (Math.PI * 2) / segments.length;

    ctx.clearRect(0, 0, size, size);

    // Aro exterior cálido
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 9, 0, Math.PI * 2);
    ctx.fillStyle = "#1E261E";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#D4A359";
    ctx.stroke();

    // Dibujar segmentos
    segments.forEach((seg, i) => {
      const start = currentAngle + i * slice;
      const end = start + slice;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, start, end);
      ctx.closePath();
      ctx.fillStyle = seg.color;
      ctx.fill();

      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(245, 239, 230, 0.35)";
      ctx.stroke();

      // Texto radial limpio y legible
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + slice / 2);
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillStyle = seg.textColor;
      const fontSize = Math.max(11, Math.round(size * 0.036));
      ctx.font = `800 ${fontSize}px "Plus Jakarta Sans", sans-serif`;

      const words = seg.shortLabel.split(" ");
      if (words.length >= 3) {
        const line1 = words.slice(0, 2).join(" ");
        const line2 = words.slice(2).join(" ");
        ctx.fillText(line1, radius - 22, -fontSize * 0.55);
        ctx.fillText(line2, radius - 22, fontSize * 0.55);
      } else {
        ctx.fillText(seg.shortLabel, radius - 22, 0);
      }
      ctx.restore();
    });

    // Pines dorados en los bordes
    segments.forEach((_, i) => {
      const pinAngle = currentAngle + i * slice;
      const px = cx + Math.cos(pinAngle) * (radius + 2);
      const py = cy + Math.sin(pinAngle) * (radius + 2);
      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = "#F5EFE6";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#5C3A21";
      ctx.stroke();
    });
  }

  function spin() {
    if (isSpinning) return;
    const segments = window.OYA.WHEEL_SEGMENTS;
    const slice = (Math.PI * 2) / segments.length;

    isSpinning = true;
    spinBtn.disabled = true;
    if (lockHint) lockHint.textContent = "Girando... ¡suerte!";

    const targetIndex = Math.floor(Math.random() * segments.length);
    // El puntero está arriba (-PI/2). Calculamos el ángulo final para centrar el segmento elegido arriba
    const pointerTop = -Math.PI / 2;
    const jitter = (Math.random() - 0.5) * slice * 0.52;
    const desiredMod = pointerTop - (targetIndex + 0.5) * slice + jitter;

    const currentMod = ((currentAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const targetMod = ((desiredMod % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    let deltaMod = targetMod - currentMod;
    if (deltaMod <= 0) deltaMod += Math.PI * 2;

    const extraSpins = (5 + Math.floor(Math.random() * 2)) * Math.PI * 2;
    const startAngle = currentAngle;
    const totalDelta = extraSpins + deltaMod;
    const duration = 4400;
    const startTime = performance.now();

    let lastPinSector = Math.floor((startAngle - pointerTop) / slice);

    function easeOutQuart(t) {
      return 1 - Math.pow(1 - t, 4);
    }

    function frame(now) {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = easeOutQuart(t);

      currentAngle = startAngle + totalDelta * eased;
      drawWheel();

      // Detectar paso por pin para tick y rebote del puntero
      const currentPinSector = Math.floor((currentAngle - pointerTop) / slice);
      if (currentPinSector !== lastPinSector) {
        lastPinSector = currentPinSector;
        window.OYA.Audio.playTick();
        if (pointerEl) {
          pointerEl.style.transform = "translateX(-50%) rotate(-18deg)";
          setTimeout(() => {
            if (pointerEl) pointerEl.style.transform = "translateX(-50%) rotate(0deg)";
          }, 70);
        }
      }

      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        isSpinning = false;
        spinBtn.disabled = false;
        onWin(segments[targetIndex]);
      }
    }

    requestAnimationFrame(frame);
  }

  function onWin(segment) {
    const code = "OYA-" + Math.floor(1000 + Math.random() * 9000);
    lastPrize = { segment, code };

    if (activeLead && activeLead.id) {
      window.OYA.Leads.updateLeadPrize(activeLead.id, segment.title, code);
    }

    window.OYA.Audio.playWin();
    launchConfetti();

    const prizeCard = document.getElementById("prize-card");
    const prizeImg = document.getElementById("prize-img");
    const prizeBadge = document.getElementById("prize-badge");
    const prizeTitle = document.getElementById("prize-title");
    const prizeDesc = document.getElementById("prize-desc");
    const prizeCode = document.getElementById("prize-code");
    const prizeSummary = document.getElementById("prize-summary");
    const prizeWaBtn = document.getElementById("prize-wa-btn");

    if (prizeImg) {
      prizeImg.src = segment.image;
      prizeImg.alt = segment.title;
    }
    if (prizeBadge) prizeBadge.textContent = segment.badge;
    if (prizeTitle) prizeTitle.textContent = segment.title;
    if (prizeDesc) prizeDesc.textContent = segment.desc;
    if (prizeCode) prizeCode.textContent = code;

    const leadName = activeLead ? activeLead.name : "Visitante";
    const leadContact = activeLead ? activeLead.contact : "";
    const leadTaste = activeLead ? activeLead.taste : "Balanceado";

    if (prizeSummary) {
      prizeSummary.innerHTML = `<strong>${escapeHtml(leadName)}</strong> · Gusto: <strong>${escapeHtml(leadTaste)}</strong>${leadContact ? ` · Contacto: <strong>${escapeHtml(leadContact)}</strong>` : ""}`;
    }

    if (prizeWaBtn) {
      const msg =
        `¡Hola Origen y Alquimia! 🎉 Acabo de girar la ruleta en la experiencia:%0A` +
        `• *Nombre:* ${encodeURIComponent(leadName)}%0A` +
        `• *Contacto:* ${encodeURIComponent(leadContact)}%0A` +
        `• *Gusto elegido:* ${encodeURIComponent(leadTaste)}%0A` +
        `• *Premio:* ${encodeURIComponent(segment.title)}%0A` +
        `• *Código cupón:* ${encodeURIComponent(code)}%0A` +
        `Quiero canjear mi premio ✨`;
      prizeWaBtn.href = `https://wa.me/${window.OYA.WHATSAPP_NUMBER}?text=${msg}`;
    }

    if (lockHint) {
      lockHint.textContent = `¡Ganaste: ${segment.shortLabel}! Reclámalo abajo 👇`;
    }

    if (prizeCard) {
      prizeCard.classList.add("show");
      setTimeout(() => {
        prizeCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 220);
    }

    if (window.OYA.App && typeof window.OYA.App.onPrizeWon === "function") {
      window.OYA.App.onPrizeWon({ segment, code });
    }
  }

  function launchConfetti() {
    const c = document.getElementById("confetti-canvas");
    if (!c) return;
    const context = c.getContext("2d");
    c.width = window.innerWidth;
    c.height = window.innerHeight;

    const colors = ["#D4A359", "#F5EFE6", "#5C3A21", "#E5BA73", "#4A6B48"];
    const pieces = Array.from({ length: 75 }, () => ({
      x: Math.random() * c.width,
      y: -20 - Math.random() * 140,
      w: 7 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    const start = performance.now();
    function tick(now) {
      const elapsed = now - start;
      context.clearRect(0, 0, c.width, c.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        context.save();
        context.translate(p.x, p.y);
        context.rotate(p.rot);
        context.fillStyle = p.color;
        context.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        context.restore();
      });

      if (elapsed < 2200) {
        requestAnimationFrame(tick);
      } else {
        context.clearRect(0, 0, c.width, c.height);
      }
    }
    requestAnimationFrame(tick);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getLastPrize() {
    return lastPrize;
  }

  window.OYA.Wheel = {
    init,
    setUnlocked,
    spin,
    getLastPrize
  };
})();
