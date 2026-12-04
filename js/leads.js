(function () {
  window.OYA = window.OYA || {};

  const STORAGE_KEY = "oya_feria_leads_v1";
  let memoryFallback = [];

  function loadLeads() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [...memoryFallback];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [...memoryFallback];
    }
  }

  function persistLeads(leads) {
    memoryFallback = [...leads];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
    } catch (e) {
      // Fallback en memoria si localStorage está restringido
    }
  }

  function addLead(lead) {
    const leads = loadLeads();
    const record = {
      id: lead.id || "lead_" + Date.now(),
      createdAt: new Date().toISOString(),
      name: lead.name,
      contact: lead.contact,
      taste: lead.taste,
      optIn: Boolean(lead.optIn),
      prize: lead.prize || "Pendiente de giro",
      coupon: lead.coupon || ""
    };
    leads.unshift(record);
    persistLeads(leads);
    updateBadge();
    return record;
  }

  function updateLeadPrize(id, prizeTitle, couponCode) {
    const leads = loadLeads();
    const idx = leads.findIndex((item) => item.id === id);
    if (idx !== -1) {
      leads[idx].prize = prizeTitle;
      leads[idx].coupon = couponCode;
      persistLeads(leads);
      updateBadge();
    }
  }

  function clearLeads() {
    persistLeads([]);
    updateBadge();
  }

  function seedDemoLead() {
    const samples = [
      { name: "Camila Torres", contact: "310 555 0192", taste: "Dulce y frutal", optIn: true, prize: "15% OFF en Combo Café + Cacao", coupon: "OYA-4821" },
      { name: "Mateo Rojas", contact: "mateo@ejemplo.co", taste: "Cacao puro", optIn: true, prize: "Prueba de Cacao Ancestral", coupon: "OYA-9134" }
    ];
    const pick = samples[Math.floor(Math.random() * samples.length)];
    return addLead(pick);
  }

  function exportJSON() {
    const leads = loadLeads();
    const blob = new Blob([JSON.stringify(leads, null, 2)], { type: "application/json" });
    triggerDownload(blob, "origen-y-alquimia-leads.json");
  }

  function exportCSV() {
    const leads = loadLeads();
    const headers = ["Fecha", "Nombre", "Contacto", "Gusto", "AceptaPromos", "Premio", "Cupon"];
    const escapeCell = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
    const rows = leads.map((l) => [
      l.createdAt,
      l.name,
      l.contact,
      l.taste,
      l.optIn ? "Sí" : "No",
      l.prize,
      l.coupon
    ].map(escapeCell).join(","));

    const csv = "\uFEFF" + [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    triggerDownload(blob, "origen-y-alquimia-leads.csv");
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function updateBadge() {
    const badge = document.getElementById("leads-count-badge");
    if (badge) {
      badge.textContent = String(loadLeads().length);
    }
  }

  function renderModalList() {
    const container = document.getElementById("leads-list-container");
    if (!container) return;
    const leads = loadLeads();

    if (leads.length === 0) {
      container.innerHTML = `<p style="text-align:center; padding:24px 8px; color:var(--roast-soft); font-weight:600;">Aún no hay registros captados. Completa la ruleta o agrega un registro de prueba.</p>`;
      return;
    }

    container.innerHTML = leads.map((l) => {
      const dateStr = new Date(l.createdAt).toLocaleString("es-CO", {
        day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit"
      });
      return `
        <div class="lead-row">
          <div class="lead-row-top">
            <span>${escapeHtml(l.name)} · <em style="color:var(--cacao);">${escapeHtml(l.taste)}</em></span>
            <span>${escapeHtml(l.coupon || "Sin código")}</span>
          </div>
          <div class="lead-row-meta">
            📱 ${escapeHtml(l.contact)} · 🎁 ${escapeHtml(l.prize)} · Promos: ${l.optIn ? "Sí" : "No"} · 🕒 ${dateStr}
          </div>
        </div>
      `;
    }).join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  window.OYA.Leads = {
    loadLeads,
    addLead,
    updateLeadPrize,
    clearLeads,
    seedDemoLead,
    exportJSON,
    exportCSV,
    updateBadge,
    renderModalList
  };
})();
