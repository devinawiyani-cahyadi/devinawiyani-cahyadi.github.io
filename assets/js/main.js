(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- language ---------------- */
  const ID = {
    "skip": "Langsung ke karya",
    "nav.work": "Karya", "nav.about": "Tentang", "nav.contact": "Kontak",
    "hero.line": "Saya membangun aplikasi web, mendesain tampilan yang dipakai orang, dan membuat konten di BINUS.",
    "hero.cta": "Lihat karya", "hero.mail": "Kirim email", "hero.note": "ini aku!",
    "work.title": "Karya pilihan",
    "work.intro": "Lima proyek, masing-masing tiga frame, diambil langsung dari situs aslinya. Arahkan kursor ke frame untuk melihat lebih dekat, atau ketuk untuk memperbesar.",
    "work.more": "Lihat lebih banyak di GitHub",
    "l.app": "Buka aplikasi", "l.video": "Video demo", "l.code": "Kode sumber", "l.live": "Situs live (MySQL)",
    "l.static": "Demo di browser", "l.proto": "Coba prototipe", "l.case": "Studi kasus", "l.figma": "Prototipe Figma", "l.site": "Kunjungi situs",
    "p1.f1": "Dasbor", "p1.f2": "Prediksi vs. aktual, minggu uji", "p1.f3": "Simulasi kebijakan restock",
    "p1.lede": "Prediksi stok untuk ritel produk segar, berbasis machine learning.",
    "p1.desc": "Masukkan atau unggah riwayat penjualan toko, lalu FreshRetail memprediksi permintaan tiap produk, merekomendasikan jumlah restock, dan memberi peringatan sebelum stok habis. Model offline-nya, ensemble LightGBM dan CatBoost yang dilatih dengan dataset FreshRetailNet-50K, mencapai WAPE 27,55%, lebih baik dari hasil terbaik di paper asli dataset tersebut (29,02%). Versi web-nya berjalan sepenuhnya di browser lewat Pyodide, tanpa server.",
    "p2.f1": "Dasbor", "p2.f2": "Analitik bisnis", "p2.f3": "Transaksi (CRUD)",
    "p2.lede": "Database bisnis untuk jaringan coffee shop, dari master data sampai penjualan harian.",
    "p2.desc": "Kelola brand, kota, gerai, produk, dan transaksi harian dari satu dasbor. Setiap tambah, ubah, dan hapus langsung tersimpan ke database MySQL, dengan proteksi foreign key supaya data yang saling terhubung tidak rusak. ID dibuat otomatis oleh sistem, revenue dihitung untuk setiap transaksi, dan halaman analitik membandingkan brand, gerai, serta kompetitor. Transaksi bisa diekspor ke CSV.",
    "p3.f1": "Beranda (high fidelity)", "p3.f2": "Kalender booking", "p3.f3": "Wireframe low fidelity",
    "p3.lede": "Booking janji temu online untuk klinik wellness di Alam Sutera.",
    "p3.desc": "Pasien memilih tanggal dan jam di kalender, mengonfirmasi, lalu mendapat tiket medis dengan kode QR, pengingat booking, dan daftar kunjungan di Jadwal Saya, lalu memberi rating pengalamannya. Proyek ini menempuh jalur lengkap, dari wireframe low fidelity sampai prototipe web high fidelity yang benar-benar berfungsi.",
    "p4.f1": "Halaman studi kasus", "p4.f2": "Layar utama aplikasi", "p4.f3": "Masalah dan solusi",
    "p4.lede": "Konsep aplikasi marketplace yang mengubah limbah makanan menjadi nilai untuk pertanian.",
    "p4.desc": "Toko roti, kantin, restoran, dan pasar membuang limbah organik setiap hari, sementara petani membayar mahal untuk pupuk kimia. Waste2Farm mempertemukan keduanya: penghasil limbah menjual limbah kompos per berat dan harga per kilo, dan petani mencari berdasarkan kategori, jarak, dan rating, lalu memesan, membayar, dan melacak pengiriman. Didesain di Figma dengan proses design thinking, dari empathize sampai test, dan disajikan sebagai halaman studi kasus interaktif.",
    "p5.f1": "Beranda", "p5.f2": "Koleksi frame", "p5.f3": "Form pemesanan",
    "p5.lede": "Website toko kacamata, didesain di Figma lalu dibangun dengan kode.",
    "p5.desc": "Lima halaman untuk brand kacamata: beranda, koleksi frame, program loyalitas dengan empat tingkat member, halaman tentang, dan form pemesanan. Saat pengunjung memilih frame, layanan, dan add-on, ringkasan pesanan dan totalnya langsung berubah.",
    "about.title": "Di antara kode dan kamera",
    "about.p1": "Saya Devina, mahasiswi Computer Science semester 3 di BINUS University. Di luar kelas, saya bekerja sebagai content creator di BINUS, jadi hari-hari saya berpindah antara code editor dan galeri kamera.",
    "about.p2": "Dua pekerjaan itu menanyakan hal yang sama: apakah orang di seberang sana paham? Karena itu proyek saya tidak berhenti di “yang penting jalan”. Aplikasi prediksi harus menjelaskan apa yang perlu di-restock, alur booking harus terasa tenang, dan prototipe harus mudah dicoba. Saya senang membawa sebuah ide dari wireframe kasar sampai menjadi sesuatu yang benar-benar bisa dibuka dan dipakai orang.",
    "about.k1": "Kuliah", "about.v1": "Computer Science, BINUS University",
    "about.k2": "Angkatan", "about.k3": "Bekerja sebagai", "about.v3": "Content creator di BINUS", "about.k4": "Domisili",
    "contact.title": "Punya proyek, posisi, atau ide kolaborasi?",
    "contact.sub": "Inbox saya terbuka. Sapa saja, atau ceritakan proyekmu.",
    "contact.copy": "Salin", "contact.copied": "Tersalin",
    "foot.top": "Kembali ke atas",
  };
  const EN = {};
  $$("[data-i18n]").forEach(el => { EN[el.dataset.i18n] = el.textContent; });
  EN["contact.copied"] = "Copied";
  let lang = "en";
  const t = k => (lang === "id" ? ID : EN)[k] ?? EN[k] ?? k;

  function setLang(next) {
    lang = next;
    document.documentElement.lang = next;
    $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === next)));
    try { localStorage.setItem("lang", next); } catch (_) {}
  }
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (_) {}
  const initial = saved || ((navigator.language || "").toLowerCase().startsWith("id") ? "id" : "en");
  if (initial !== "en") setLang(initial);
  $$(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

  /* ---------------- nav: follows the ground beneath it ---------------- */
  const nav = $("#nav");
  const hero = $(".hero");
  const paper = $$("[data-theme='paper']");
  const sections = $$("main section[id]");
  const navLinks = $$(".nav__links a");
  function onScroll() {
    const y = nav.offsetHeight / 2;
    const overPaper = paper.some(s => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom >= y; });
    const pastHero = hero.getBoundingClientRect().bottom < nav.offsetHeight + 8;
    nav.classList.toggle("is-paper", overPaper);
    nav.classList.toggle("is-solid", pastHero && !overPaper);
    let current = null;
    sections.forEach(s => { if (s.getBoundingClientRect().top <= innerHeight * .4) current = s.id; });
    navLinks.forEach(a => a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + current)));
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  /* ---------------- film: edge print + grease-pencil loop ---------------- */
  const LOOP = "M 52 160 C 30 88 130 26 268 22 C 420 18 530 64 546 148 C 562 236 448 300 290 304 C 140 308 36 262 30 176 C 26 118 70 70 150 46 C 172 40 196 36 214 34";
  $$(".strip").forEach(strip => {
    const roll = strip.dataset.roll;
    let n = parseInt(strip.dataset.start, 10) || 1;
    $$(".frame", strip).forEach((f, i) => {
      f.dataset.edge = (i === 0 ? roll + "   " : "") + "▸ " + n + "   " + n + "A";
      f.setAttribute("aria-label", (lang === "id" ? "Perbesar: " : "Enlarge: ") + $("img", f).alt);
      n++;
    });
    const first = $(".frame", strip);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "mark");
    svg.setAttribute("viewBox", "0 0 576 330");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("aria-hidden", "true");
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", LOOP);
    svg.appendChild(p);
    first.appendChild(svg);
  });

  // dash length must be measured after layout, in screen pixels (non-scaling stroke)
  function measureLoops() {
    $$(".mark path").forEach(p => {
      const svg = p.ownerSVGElement;
      const sx = svg.clientWidth / 576, sy = svg.clientHeight / 330;
      const len = p.getTotalLength() * Math.max(sx, sy) * 1.05;
      p.style.setProperty("--len", Math.ceil(len));
    });
  }
  measureLoops();
  addEventListener("resize", measureLoops);

  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-marked"); io.unobserve(e.target); } });
    }, { threshold: .6 });
    $$(".strip").forEach(s => io.observe(s));
  } else {
    $$(".strip").forEach(s => s.classList.add("is-marked"));
  }

  /* ---------------- loupe (fine pointers only) ---------------- */
  const loupe = $("#loupe");
  const ZOOM = 2.6;
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    $$(".frame").forEach(f => {
      const img = $("img", f);
      f.addEventListener("pointerenter", () => {
        loupe.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
        loupe.classList.add("is-on");
      });
      f.addEventListener("pointerleave", () => loupe.classList.remove("is-on"));
      f.addEventListener("pointermove", e => {
        const r = img.getBoundingClientRect();
        const x = Math.min(Math.max(e.clientX - r.left, 0), r.width);
        const y = Math.min(Math.max(e.clientY - r.top, 0), r.height);
        const half = loupe.offsetWidth / 2;
        loupe.style.left = e.clientX + "px";
        loupe.style.top = e.clientY + "px";
        loupe.style.backgroundSize = `${r.width * ZOOM}px ${r.height * ZOOM}px`;
        loupe.style.backgroundPosition = `${half - x * ZOOM}px ${half - y * ZOOM}px`;
      });
    });
    addEventListener("scroll", () => loupe.classList.remove("is-on"), { passive: true });
  }

  /* ---------------- lightbox ---------------- */
  const box = $("#lightbox");
  const boxImg = $("#lightbox-img");
  const boxCap = $("#lightbox-cap");
  $$(".frame").forEach(f => f.addEventListener("click", () => {
    const img = $("img", f);
    boxImg.src = f.dataset.full || img.src;
    boxImg.alt = img.alt;
    const title = $(".roll__title", f.closest(".roll")).textContent;
    boxCap.textContent = `${title} · ${$(".frame__cap", f).textContent}`;
    loupe.classList.remove("is-on");
    if (typeof box.showModal === "function") box.showModal(); else window.open(boxImg.src, "_blank");
  }));
  box.addEventListener("click", e => { if (e.target === box || e.target.closest("[data-close]")) box.close(); });

  /* ---------------- copy email ---------------- */
  $$("[data-copy]").forEach(btn => btn.addEventListener("click", async () => {
    const label = $(".copy__label", btn);
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.classList.add("is-done");
      label.textContent = t("contact.copied");
      setTimeout(() => { btn.classList.remove("is-done"); label.textContent = t("contact.copy"); }, 2200);
    } catch (_) {
      location.href = "mailto:" + btn.dataset.copy;
    }
  }));

  $("#year").textContent = new Date().getFullYear();
})();
