/* =========================================================
   EDIT HERE
   CONTACT.whatsapp : number with country code, digits only, e.g. "6281234567890"
                      (leave "" to use Telegram for the Chat button)
   projects         : title, img, alt, and en/id text: what (function) + benefit
   ========================================================= */
const CONTACT = { whatsapp: "", telegram: "betarikodigital" };

const projects = [
  {"title": "Server Room Monitor", "img": "assets/project-serveroom.jpg", "alt": "Server room monitoring dashboard with rack temperature heatmap, UPS and AC status", "en": {"what": "Tracks rack temperature, UPS and AC status in real time.", "benefit": "Spot overheating or power problems before servers go down."}, "id": {"what": "Memantau suhu rak, UPS, dan AC ruang server secara langsung.", "benefit": "Masalah panas atau listrik terdeteksi sebelum server mati."}},
  {"title": "Perimeter Security", "img": "assets/project-perimeter-web.png", "alt": "Perimeter security dashboard with site plan, camera feeds and intrusion event feed", "en": {"what": "Site plan with camera feeds and a live intrusion event feed.", "benefit": "Guards see where an alarm happens and verify it on camera at once."}, "id": {"what": "Denah lokasi dengan kamera dan daftar kejadian intrusi secara langsung.", "benefit": "Petugas langsung tahu lokasi alarm dan bisa memverifikasinya lewat kamera."}},
  {"title": "Security Operations Center", "img": "assets/project-soc-web.png", "alt": "Security operations center dashboard with alerts per hour, severity mix and recent incidents", "en": {"what": "Collects firewall, IDS/IPS and SIEM alerts in one view.", "benefit": "Critical incidents are prioritized and response time gets shorter."}, "id": {"what": "Mengumpulkan peringatan firewall, IDS/IPS, dan SIEM dalam satu layar.", "benefit": "Insiden kritis diprioritaskan dan waktu respons jadi lebih singkat."}},
  {"title": "SCADA Plant Overview", "img": "assets/project-scada-web.png", "alt": "SCADA plant overview with reactor process diagram, active alarms and temperature trend", "en": {"what": "Reactor process diagram with active alarms and temperature trend.", "benefit": "Operators see plant condition and abnormal readings at a glance."}, "id": {"what": "Diagram proses reaktor dengan alarm aktif dan tren suhu.", "benefit": "Operator melihat kondisi pabrik dan angka tidak normal sekilas."}},
  {"title": "Production Line OEE", "img": "assets/project-oee-web.png", "alt": "Production line dashboard with OEE gauge, output per hour and downtime reasons", "en": {"what": "Shows OEE, hourly output and downtime reasons.", "benefit": "Find what slows the line and improve productivity with data."}, "id": {"what": "Menampilkan OEE, output per jam, dan penyebab downtime.", "benefit": "Mudah menemukan penyebab lini melambat dan meningkatkan produktivitas dengan data."}},
  {"title": "ESP32 Sensor Hub", "img": "assets/project-esp32hub-web.png", "alt": "ESP32 sensor hub dashboard with MQTT nodes, OTA update progress and live sensor readings", "en": {"what": "Manages ESP32 sensor nodes over MQTT with OTA updates and live readings.", "benefit": "Update many devices remotely and watch every sensor from one place."}, "id": {"what": "Mengelola node sensor ESP32 lewat MQTT, lengkap dengan update OTA dan data langsung.", "benefit": "Firmware banyak perangkat diperbarui dari jauh dan semua sensor dipantau dari satu tempat."}},
  {"title": "Network Operations Center", "img": "assets/project-noc-web.png", "alt": "Network operations center dashboard with WAN traffic, link utilization and device status", "en": {"what": "Shows WAN traffic, link utilization and device status.", "benefit": "Congestion or a down link is caught early, keeping the network stable."}, "id": {"what": "Menampilkan trafik WAN, pemakaian link, dan status perangkat.", "benefit": "Kemacetan atau link putus terdeteksi lebih awal sehingga jaringan tetap stabil."}},
  {"title": "Staff Location Tracker", "img": "assets/project-staff-tracker-web.png", "alt": "Indoor floor plan showing live employee locations", "en": {"what": "Indoor floor plan showing where employees are, live.", "benefit": "Find people fast and support safety and emergency headcount."}, "id": {"what": "Denah dalam ruangan yang menunjukkan posisi karyawan secara langsung.", "benefit": "Mencari orang jadi cepat dan membantu pendataan saat evakuasi."}},
  {"title": "Switch Monitor", "img": "assets/project-switch-map-web.png", "alt": "Map of network switches grouped by area with status from syslog", "en": {"what": "Map of all network switches by area, with status from syslog.", "benefit": "See which areas have problems and which switches stopped reporting."}, "id": {"what": "Peta semua switch jaringan per area dengan status dari log syslog.", "benefit": "Terlihat area mana yang bermasalah dan switch mana yang berhenti mengirim log."}},
  {"title": "Network Monitor", "img": "assets/project-network-monitor-live-web.png", "alt": "Network problem monitor with port drops, loops and admin access events", "en": {"what": "Reads switch logs and reports port drops, loops and admin access.", "benefit": "Network problems explained in plain language, with an alarm on repeated events."}, "id": {"what": "Membaca log switch dan melaporkan port putus, loop, dan akses admin.", "benefit": "Masalah jaringan dijelaskan dengan bahasa sederhana, dengan alarm saat kejadian berulang."}},
];

document.addEventListener("DOMContentLoaded", () => {
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const id = document.documentElement.lang === "id";
  const preview = id ? "Pratinjau" : "Preview";

  $("year").textContent = new Date().getFullYear();

  /* Chat button: WhatsApp if set, otherwise Telegram */
  document.querySelectorAll("[data-chat]").forEach((a) => {
    if (CONTACT.whatsapp) {
      const text = id
        ? "Halo Betariko, saya ingin berdiskusi tentang proyek: "
        : "Hello Betariko, I'd like to discuss a project: ";
      a.href = "https://wa.me/" + CONTACT.whatsapp + "?text=" + encodeURIComponent(text);
    } else {
      a.href = "https://t.me/" + CONTACT.telegram;
    }
  });

  $("themeToggle").addEventListener("click", () => {
    const root = document.documentElement;
    const dark = root.getAttribute("data-theme") !== "dark";
    root.setAttribute("data-theme", dark ? "dark" : "light");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
  });

  const lb = $("lightbox");
  $("lbClose").addEventListener("click", () => lb.close());
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });

  const L = id ? "id" : "en";
  const labels = id ? ["Fungsi", "Manfaat"] : ["Function", "Benefit"];
  $("projectGrid").innerHTML = projects
    .map(
      (p, i) => `<button class="proj" type="button" data-preview="${i}" aria-label="${preview} ${esc(p.title)}">
        <img src="${esc(p.img)}" alt="${esc(p.alt || p.title)}" loading="lazy" />
        <span class="pt"><b>${esc(p.title)}</b><small>${esc(p[L].what)}</small></span></button>`
    )
    .join("");
  $("projectGrid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-preview]");
    if (!b) return;
    const p = projects[Number(b.dataset.preview)];
    $("lbImg").src = p.img;
    $("lbImg").alt = p.alt || p.title;
    $("lbCaption").innerHTML =
      `<b>${esc(p.title)}</b><p><em>${labels[0]}</em>${esc(p[L].what)}</p><p><em>${labels[1]}</em>${esc(p[L].benefit)}</p>`;
    lb.showModal();
  });

  const navLinks = [...document.querySelectorAll("[data-nav]")];
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.dataset.nav === en.target.id));
      }),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    navLinks.forEach((a) => { const s = $(a.dataset.nav); if (s) spy.observe(s); });
  }
});
