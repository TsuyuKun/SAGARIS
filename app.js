// -----------------------------------------
// Helper untuk update panel konteks kanan
// -----------------------------------------
function updateContextPanel(data) {
  const {
    desa,
    summary,
    ph,
    lembap,
    banjir,
    rekom,
    tindakan,
    demand,
  } = data;

  const contextTitle = document.getElementById("contextTitle");
  const contextSummary = document.getElementById("contextSummary");

  const ctxPH = document.getElementById("ctxPH");
  const ctxMoist = document.getElementById("ctxMoist");
  const ctxFlood = document.getElementById("ctxFlood");

  const ctxRekom = document.getElementById("ctxRekom");
  const ctxAction = document.getElementById("ctxAction");
  const ctxDemand = document.getElementById("ctxDemand");

  if (!contextTitle) return;

  contextTitle.textContent = "Desa Terpilih: " + desa;
  contextSummary.textContent = summary;

  ctxPH.textContent = "Rata-rata pH " + ph;
  ctxMoist.textContent = "Kelembapan: " + lembap;
  ctxFlood.textContent = "Tanda banjir: " + banjir;

  ctxRekom.innerHTML = rekom
    .split(";")
    .map((x) => x.trim())
    .map((x) => {
      if (x.toLowerCase().includes("talas")) {
        return `<span style="color:#dc2626;font-weight:500;">${x}</span>`;
      }
      return x;
    })
    .join("<br />");

  ctxAction.textContent = tindakan;

  ctxDemand.innerHTML = demand
    .split(";")
    .map((x) => x.trim())
    .join("<br />");
}

// --------------------------------
// Sidebar navigation active state
// --------------------------------
const sidebarNav = document.getElementById("sidebarNav");
if (sidebarNav) {
  sidebarNav.addEventListener("click", (e) => {
    const item = e.target.closest(".nav-item");
    if (!item) return;

    document
      .querySelectorAll(".nav-item")
      .forEach((el) => el.classList.remove("active"));
    item.classList.add("active");

    console.log(
      "[NAV] Pindah tampilan ke:",
      item.getAttribute("data-page") || "(tidak ditentukan)"
    );
  });
}

// Navigasi sidebar untuk halaman baru
if (sidebarNav) {
  sidebarNav.addEventListener("click", (e) => {
    const item = e.target.closest(".nav-item");
    if (!item) return;
    const page = item.getAttribute("data-page");
    document.querySelectorAll(".nav-item").forEach(el => el.classList.remove("active"));
    item.classList.add("active");

    // Arahkan ke halaman prakiraan cuaca harian
    if (page === "weather-daily") {
      window.location.href = "cuaca.html";
      return;
    }
  });
}


// --------------------------------
// Alert bell (header kanan)
// --------------------------------
const alertBell = document.getElementById("alertBell");
const alertCount = document.getElementById("alertCount");
if (alertBell && alertCount) {
  alertBell.addEventListener("click", () => {
    alert("3 peringatan prioritas belum ditindaklanjuti.");
  });
}

// --------------------------------
// Klik daftar peringatan prioritas
// --------------------------------
const alertList = document.getElementById("alertList");

const contextTitle = document.getElementById("contextTitle");
const contextSummary = document.getElementById("contextSummary");

const ctxPH = document.getElementById("ctxPH");
const ctxMoist = document.getElementById("ctxMoist");
const ctxFlood = document.getElementById("ctxFlood");

const ctxRekom = document.getElementById("ctxRekom");
const ctxAction = document.getElementById("ctxAction");
const ctxDemand = document.getElementById("ctxDemand");

if (alertList) {
  alertList.addEventListener("click", (e) => {
    const li = e.target.closest(".alert-item");
    if (!li) return;

    const desa = li.getAttribute("data-desa") || "—";
    const summary = li.getAttribute("data-summary") || "—";

    const ph = li.getAttribute("data-ph") || "—";
    const lembap = li.getAttribute("data-kelembapan") || "—";
    const banjir = li.getAttribute("data-banjir") || "—";

    const rekom = li.getAttribute("data-rekomendasi") || "—";
    const tindakan = li.getAttribute("data-tindakan") || "—";
    const demand = li.getAttribute("data-demand") || "—";

    updateContextPanel({
      desa,
      summary,
      ph,
      lembap,
      banjir,
      rekom,
      tindakan,
      demand,
    });

    console.log("[CTX] Memuat data desa:", desa);
  });
}

// --------------------------------
// Tombol aksi panel kanan
// --------------------------------
const btnExport = document.getElementById("btnExport");
const btnFunded = document.getElementById("btnFunded");
const btnNotify = document.getElementById("btnNotify");

if (btnExport) {
  btnExport.addEventListener("click", () => {
    alert("Menghasilkan PDF ringkasan desa terpilih (mock).");
  });
}
if (btnFunded) {
  btnFunded.addEventListener("click", () => {
    alert("Status ditandai sebagai 'Sudah Didanai' (mock).");
  });
}
if (btnNotify) {
  btnNotify.addEventListener("click", () => {
    alert("Notifikasi terkirim ke Penyuluh lapangan (mock).");
  });
}

// --------------------------------
// Link cepat dari kartu
// --------------------------------
const openSuitability = document.getElementById("openSuitability");
if (openSuitability) {
  openSuitability.addEventListener("click", () => {
    alert("Membuka modul 'Kesesuaian Lahan' (mock).");
  });
}

const openSupplyDemand = document.getElementById("openSupplyDemand");
if (openSupplyDemand) {
  openSupplyDemand.addEventListener("click", () => {
    alert("Membuka modul 'Produksi & Permintaan' (mock).");
  });
}

// --------------------------------
// Ganti wilayah aktif (header kiri)
// --------------------------------
const regionSelect = document.getElementById("regionSelect");
const regionName = document.getElementById("regionName");

if (regionSelect && regionName) {
  regionSelect.addEventListener("click", () => {
    const current = regionName.textContent.trim();
    // toggle antara Tulungagung dan Trenggalek
    const next = current === "Tulungagung" ? "Trenggalek" : "Tulungagung";
    regionName.textContent = next;
    alert("Wilayah aktif diganti menjadi: " + next);
  });
}

// ==================================================
// LEAFLET MAP SETUP (Tulungagung)
// ==================================================

const leafletDiv = document.getElementById("leafletMap");
if (leafletDiv) {
  // Koordinat pusat Tulungagung (perkiraan)
  const map = L.map("leafletMap", {
    zoomControl: true,
    minZoom: 8,
    maxZoom: 18,
  }).setView([-8.07, 111.90], 11);

  // Basemap satelit (skema OpenMapTiles / MapTiler)
  // Pastikan API key valid.
  const satelliteTiles = L.tileLayer(
    "https://api.maptiler.com/tiles/satellite-v2/{z}/{x}/{y}.jpg?key=LTYjFQeomRfetQbTCERa",
    {
      maxZoom: 20,
      tileSize: 256,
      attribution:
        "Citra © MapTiler, Data © OpenMapTiles & kontributor lainnya",
    }
  );
  satelliteTiles.addTo(map);

  // Style poligon menurut status
  function styleDesa(status) {
    if (status === "ok") {
      return {
        color: "rgba(15,23,42,0.6)",
        weight: 1.5,
        fillColor: "#16a34a", // hijau aman
        fillOpacity: 0.15,
      };
    }
    if (status === "fix") {
      return {
        color: "rgba(15,23,42,0.6)",
        weight: 1.5,
        fillColor: "#eab308", // kuning perlu perbaikan
        fillOpacity: 0.15,
      };
    }
    if (status === "risk") {
      return {
        color: "rgba(15,23,42,0.6)",
        weight: 1.5,
        fillColor: "#ef4444", // merah risiko tinggi
        fillOpacity: 0.15,
      };
    }
    return {
      color: "#334155",
      weight: 1.5,
      fillColor: "#94a3b8",
      fillOpacity: 0.4,
    };
  }

  // Hover highlight
  function highlightFeature(e) {
    const layer = e.target;
    layer.setStyle({
      weight: 2,
      color: "#000000",
      fillOpacity: 0.75,
    });
    if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
      layer.bringToFront();
    }
  }

  // Reset hover
  function resetHighlight(e) {
    const layer = e.target;
    const o = layer.options.__originalStyle;
    if (o) {
      layer.setStyle(o);
    }
  }

  // Klik poligon → update panel kanan
  function onPolygonClick(e) {
    const layer = e.target;
    const attr = layer.feature.properties;
  
    updateContextPanel({
      desa: attr.desa,
      summary: attr.summary,
      ph: attr.ph,
      lembap: attr.kelembapan,
      banjir: attr.banjir,
      rekom: attr.rekomendasi,
      tindakan: attr.tindakan,
      demand: attr.demand,
    });
  
    // Jika tab prakiraan cuaca sedang aktif, muat prakiraan untuk desa ini
    const activeTab = document.querySelector(".tab-btn.active")?.dataset.tab;
    if (activeTab === "weather" && attr.adm4) {
      loadWeatherData(attr.adm4);
    }
  
    layer.bindPopup(`<strong>${attr.desa}</strong><br>${attr.summary}`).openPopup();
  }

  // Binding event hover/click
  function bindDesaEvents(feature, layer) {
    layer.options.__originalStyle = {
      color: layer.options.color,
      weight: layer.options.weight,
      fillColor: layer.options.fillColor,
      fillOpacity: layer.options.fillOpacity,
    };

    layer.on({
      mouseover: highlightFeature,
      mouseout: resetHighlight,
      click: onPolygonClick,
    });
  }

  // Mock poligon sekitar Tulungagung (bukan batas administratif resmi)
  const desaPolygons = [
    {
      desa: "Kalidawir",
      adm4: "35.04.14.2004",
      status: "fix",
      summary: "Prioritas tinggi · 42 ha perlu rehabilitasi tanah",
      ph: "4,7 (asam)",
      kelembapan: "Rendah",
      banjir: "Tidak ada",
      rekomendasi:
        "Sorgum (skor 0,82); Ubi kayu (skor 0,77); Talas (skor 0,35 – pH terlalu rendah)",
      tindakan:
        "Aplikasikan dolomit ±1,5 t/ha untuk menaikkan pH menjadi ~5,5 agar talas dapat tumbuh. Estimasi total 63 ton untuk 42 ha.",
      demand:
        "Permintaan talas Jan 2026: 14 ton; Saat ini terpenuhi: 0 ton (defisit); Alternatif: surplus ubi kayu dari Desa Pucanglaban (9 ton).",
      coords: [
        [-8.09, 111.88],
        [-8.07, 111.90],
        [-8.08, 111.93],
        [-8.11, 111.92],
        [-8.12, 111.89],
      ],
    },
    {
      desa: "Ngunut",      
      adm4: "35.04.11.2011",
      status: "ok",
      summary: "Permintaan MBG belum terpenuhi · Fokus talas Januari",
      ph: "5,4 (cukup)",
      kelembapan: "Sedang",
      banjir: "Rendah",
      rekomendasi:
        "Talas (butuh pasokan bibit); Ubi kayu (aman); Sorgum (skala kecil)",
      tindakan:
        "Pastikan rantai pasok talas untuk Januari MBG. Koordinasi koperasi desa.",
      demand:
        "Kebutuhan talas MBG Januari belum terpenuhi dari prakiraan panen.",
      coords: [
        [-8.05, 111.93],
        [-8.03, 111.95],
        [-8.04, 111.98],
        [-8.07, 111.97],
        [-8.07, 111.94],
      ],
    },
    {
      desa: "Boyolangu",
      adm4: "35.04.02.2004",
      status: "risk",
      summary: "Risiko banjir tinggi · Penyesuaian tanam talas",
      ph: "5,8 (netral sedikit asam)",
      kelembapan: "Basah",
      banjir: "Risiko tinggi akhir Desember",
      rekomendasi:
        "Ubi kayu (aman); Talas (tunda tanam); Sorgum (hindari cekungan genangan)",
      tindakan:
        "Hindari tanam talas akhir Desember; pindah ke setelah 5 Jan dan gunakan bedengan tinggi.",
      demand:
        "Jadwal tanam digeser untuk menghindari kerusakan bibit.",
      coords: [
        [-8.10, 111.94],
        [-8.09, 111.96],
        [-8.10, 111.99],
        [-8.13, 111.98],
        [-8.12, 111.95],
      ],
    },
  ];

  // Tambahkan poligon ke peta
  const allCoords = [];
  desaPolygons.forEach((d) => {
    const layer = L.polygon(d.coords, styleDesa(d.status)).addTo(map);

    layer.feature = {
      type: "Feature",
      properties: {
        desa: d.desa,
        adm4: d.adm4, // <-- tambahkan ini
        summary: d.summary,
        ph: d.ph,
        kelembapan: d.kelembapan,
        banjir: d.banjir,
        rekomendasi: d.rekomendasi,
        tindakan: d.tindakan,
        demand: d.demand,
        status: d.status,
      },
    };
    

    bindDesaEvents(layer.feature, layer);
    allCoords.push(...d.coords);
  });

  // Sesuaikan view agar semua poligon terlihat
  const bounds = L.latLngBounds(allCoords);
  map.fitBounds(bounds, { padding: [20, 20] });
}

// ============================
// TAB SWITCHING
// ============================
const tabButtons = document.querySelectorAll(".tab-btn");
const infoBody = document.querySelector(".context-body");
const weatherBody = document.getElementById("weatherBody");

tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    tabButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    if (btn.dataset.tab === "weather") {
      infoBody.style.display = "none";
      weatherBody.style.display = "block";
      loadWeatherData();
    } else {
      infoBody.style.display = "block";
      weatherBody.style.display = "none";
    }
  });
});

// === Chart Produksi vs Permintaan ===
const ctxChart = document.getElementById("supplyChart");
if (ctxChart) {
  new Chart(ctxChart, {
    type: "bar",
    data: {
      labels: ["Talas", "Ubi Kayu", "Sorgum"],
      datasets: [
        {
          label: "Produksi (ton)",
          data: [10, 25, 12],
          backgroundColor: "#16a34a",
          borderRadius: 6,
        },
        {
          label: "Permintaan (ton)",
          data: [14, 22, 10],
          backgroundColor: "#ef4444",
          borderRadius: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: { display: false } },
        y: { beginAtZero: true },
      },
      plugins: { legend: { display: false } },
    },
  });
}

// === Prakiraan Cuaca BMKG ===
async function loadWeatherData(adm4 = "35.04.14.2004") {
  const content = document.getElementById("weatherContent");
  content.textContent = "Mengambil data prakiraan cuaca dari BMKG...";

  try {
    const res = await fetch(
      `https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4=${adm4}`
    );
    if (!res.ok) throw new Error("Gagal menghubungi BMKG");

    const json = await res.json();
    const lokasi = json.lokasi || {};
    const data = json.data?.[0]?.cuaca?.flat() || [];

    if (!data.length) {
      content.textContent = "Data prakiraan belum tersedia untuk wilayah ini.";
      return;
    }

    content.innerHTML = `
      <div style="margin-bottom:8px;">
        <strong>${lokasi.desa || "Desa Tidak Dikenal"}</strong><br>
        ${lokasi.kecamatan || ""}, ${lokasi.kotkab || ""}<br>
        Koordinat: ${lokasi.lat || "-"}, ${lokasi.lon || "-"}
      </div>
    ` + data
      .slice(0, 10)
      .map(
        (f) => `
        <div class="weather-item">
          <img src="${f.image}" alt="${f.weather_desc}" />
          <div>
            <strong>${new Date(f.local_datetime).toLocaleString("id-ID", {
              hour: "2-digit",
              day: "numeric",
              month: "short",
            })}</strong>
            <div>${f.weather_desc}</div>
            <div>Suhu: ${f.t}°C | RH: ${f.hu}%</div>
          </div>
        </div>`
      )
      .join("");
  } catch (e) {
    console.error(e);
    content.textContent =
      "Tidak dapat memuat data prakiraan cuaca. Pastikan koneksi tersedia.";
  }
}


