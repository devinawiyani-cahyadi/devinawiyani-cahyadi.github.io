(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} },
  };

  /* ---------------- language ---------------- */
  const ID = {
    "skip": "Langsung ke karya",
    "nav.about": "Tentang", "nav.work": "Karya", "nav.contact": "Kontak",
    "hero.line": "Mahasiswi Computer Science di BINUS University yang juga aktif sebagai Content Creator. Memiliki ketertarikan dalam pemrograman, struktur data, database, pengembangan web, serta UI/UX Design.",
    "hero.cta": "Lihat karya saya", "hero.talk": "Hubungi saya",
    "st.creator": "Content Creator @ BINUS", "st.c": "C & Struktur Data", "st.ux": "Desain UI/UX",
    "about.title": "Halo, saya Devina.",
    "about.p1": "Saya mahasiswi Computer Science semester 3 di BINUS University. Saya memiliki dasar yang kuat di pemrograman C dan struktur data, dan juga membangun aplikasi web, mulai dari prediksi stok berbasis machine learning sampai dasbor berbasis database.",
    "about.p2": "Selain kuliah, saya bekerja sebagai Content Creator di BINUS. Pengalaman ini memengaruhi cara saya mendesain: saya berusaha membuat karya yang jelas, rapi, dan mudah dipahami.",
    "s1.t": "C & Struktur Data", "s1.d": "Struct, Trie, rekursi, sorting, searching, dan alokasi memori dinamis.",
    "s2.t": "Pengembangan Web", "s2.d": "Python dan Flask, PHP dan MySQL, JavaScript, serta machine learning untuk prediksi.",
    "s3.t": "Desain UI/UX", "s3.d": "Wireframe, prototipe Figma, dan studi kasus UX.",
    "s1.n": "2 proyek", "s2.n": "4 proyek", "s3.n": "3 proyek",
    "s1.l": "Lihat proyek C", "s2.l": "Lihat proyek web", "s3.l": "Lihat proyek UI/UX",
    "cr.title": "Content Creator di BINUS University",
    "cr.text": "Sejak 2025, di samping kuliah, saya membuat konten untuk BINUS University yang dipublikasikan di akun TikTok @binusambassador.",
    "work.title": "Karya pilihan",
    "f.all": "Semua", "f.web": "Aplikasi web", "f.c": "C & Struktur Data",
    "t.web": "Aplikasi web", "t.mobile": "Konsep aplikasi mobile", "t.site": "Website", "t.c": "Program C", "t.algo": "Algoritma", "t.ds": "Struktur Data",
    "l.app": "Buka aplikasi", "l.video": "Video demo", "l.code": "Kode sumber", "l.live": "Situs live",
    "l.proto": "Coba prototipe", "l.case": "Studi kasus", "l.figma": "Prototipe Figma", "l.site": "Kunjungi situs",
    "p1.lede": "Prediksi stok untuk ritel produk segar.",
    "p1.desc": "Unggah riwayat penjualan toko, lalu FreshRetail memprediksi permintaan setiap produk, merekomendasikan jumlah restock, dan memberi peringatan sebelum rak kosong. Model ensemble LightGBM dan CatBoost-nya, yang dilatih dengan dataset FreshRetailNet-50K, mencapai WAPE 27,55%, lebih rendah dari hasil terbaik di paper dataset tersebut (29,02%). Versi web-nya berjalan sepenuhnya di browser lewat Pyodide.",
    "p2.lede": "Sistem manajemen untuk jaringan coffee shop.",
    "p2.desc": "Kelola brand, kota, gerai, produk, dan transaksi harian di satu tempat. Setiap tambah, ubah, dan hapus langsung tersimpan ke MySQL, dengan proteksi foreign key yang menjaga data saling terhubung tetap utuh. ID dibuat otomatis, revenue dihitung per transaksi, dan halaman analitik membandingkan brand, gerai, serta kompetitor.",
    "p3.lede": "Booking janji temu klinik secara online.",
    "p3.desc": "Pasien memilih tanggal dan jam, mengonfirmasi, lalu mendapat tiket medis dengan kode QR, pengingat booking, dan halaman Jadwal Saya untuk kunjungan berikutnya, kemudian memberi rating. Dikerjakan dari wireframe low fidelity sampai prototipe web high fidelity yang benar-benar berfungsi.",
    "p4.lede": "Mengubah limbah makanan menjadi nilai untuk pertanian.",
    "p4.desc": "Konsep marketplace yang mempertemukan toko roti, kantin, restoran, dan pasar dengan petani yang membutuhkan bahan kompos terjangkau. Penjual memasang limbah organik per berat dan harga per kilo; petani mencari berdasarkan kategori, jarak, dan rating, lalu memesan, membayar, dan melacak pengiriman. Dirancang di Figma melalui proses design thinking yang lengkap.",
    "p5.lede": "Website untuk toko kacamata.",
    "p5.desc": "Lima halaman untuk brand kacamata: beranda, koleksi frame, program loyalitas empat tingkat, tentang, dan form pemesanan yang ringkasan serta totalnya langsung berubah saat pengunjung memilih frame, layanan, dan add-on.",
    "p6.lede": "Program pengolah data restoran dengan bahasa C.",
    "p6.desc": "Program command-line yang memuat CSV berisi 7.369 restoran ke dalam array struct, lalu bisa menampilkan sejumlah baris, mencari berdasarkan kolom, mengurutkan naik atau turun dengan bubble sort buatan sendiri, dan mengekspor hasilnya ke file CSV baru. Semua input divalidasi, dari jumlah baris sampai nama kolom.",
    "p7.lede": "Kamus kata slang berbasis Trie dengan bahasa C.",
    "p7.desc": "Tambahkan kata slang baru beserta artinya (atau perbarui yang sudah ada), cari kata apa pun secara instan, tampilkan semua kata dengan awalan tertentu, dan jelajahi seluruh kamus secara alfabetis. Dibangun di atas Trie dengan memori dinamis dan traversal rekursif, plus validasi input di setiap menu.",
    "work.more": "Lihat lebih banyak di GitHub",
    "contact.title": "Hubungi saya",
    "contact.sub": "Silakan hubungi saya lewat email atau Instagram.",
    "contact.copy": "Salin email", "contact.copied": "Tersalin!",
    "foot.made": "Computer Science · BINUS University · Alam Sutera", "foot.top": "Kembali ke atas",
    "g.of": "dari", "theme.toDark": "Ganti ke mode gelap", "theme.toLight": "Ganti ke mode terang",
  };
  const EN = { "contact.copied": "Copied!", "g.of": "of", "theme.toDark": "Switch to dark mode", "theme.toLight": "Switch to light mode" };
  $$("[data-i18n]").forEach(el => { EN[el.dataset.i18n] = el.textContent; });
  let lang = "en";
  const t = k => (lang === "id" ? ID[k] : EN[k]) ?? EN[k] ?? k;
  function setLang(next) {
    lang = next;
    document.documentElement.lang = next;
    $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === next)));
    store.set("lang", next);
    const tg = document.getElementById("theme-toggle");
    if (tg) tg.setAttribute("aria-label", document.documentElement.dataset.theme === "dark" ? t("theme.toLight") : t("theme.toDark"));
  }
  const savedLang = store.get("lang") || ((navigator.language || "").toLowerCase().startsWith("id") ? "id" : "en");
  if (savedLang !== "en") setLang(savedLang);
  $$(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

  /* ---------------- dark mode ---------------- */
  const toggle = $("#theme-toggle");
  const BAR = { light: "#dbe8f3", dark: "#1b1411" };
  function setTheme(mode, save) {
    document.documentElement.dataset.theme = mode;
    const dark = mode === "dark";
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.setAttribute("aria-label", dark ? t("theme.toLight") : t("theme.toDark"));
    const m = $('meta[name="theme-color"]'); if (m) m.content = BAR[mode];
    if (save) store.set("theme", mode);
  }
  setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light", false);
  toggle.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true));

  /* ---------------- nav ---------------- */
  const nav = $("#nav");
  const sections = $$("main section[id]");
  const links = $$(".nav__links a");
  function onScroll() {
    nav.classList.toggle("is-scrolled", scrollY > 24);
    let cur = null;
    sections.forEach(s => { if (s.getBoundingClientRect().top <= innerHeight * .4) cur = s.id; });
    links.forEach(a => a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + cur)));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- filters ---------------- */
  const grid = $(".grid");
  $$(".filters button").forEach(btn => btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    $$(".filters button").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
    grid.classList.toggle("is-filtered", f !== "all");
    $$(".card", grid).forEach(c => { c.hidden = f !== "all" && !c.dataset.cat.split(" ").includes(f); });
  }));

  /* ---------------- skills: cards on desktop, accordion on mobile ---------------- */
  const wide = matchMedia("(min-width: 821px)");
  const skills = $$(".skill");
  function layoutSkills() {
    skills.forEach((d, i) => { d.open = wide.matches ? true : i === 0; });
  }
  skills.forEach(d => $("summary", d).addEventListener("click", e => { if (wide.matches) e.preventDefault(); }));
  layoutSkills();
  wide.addEventListener("change", layoutSkills);
  $$("[data-jump]").forEach(a => a.addEventListener("click", () => {
    const b = $(`.filters button[data-filter="${a.dataset.jump}"]`);
    if (b) b.click();
  }));

  /* ---------------- gallery ---------------- */
  const G = {
    freshretail: [["freshretail-1", "Dashboard", "Dasbor"], ["freshretail-2", "Forecast vs. actual, test week", "Prediksi vs. aktual, minggu uji"], ["freshretail-3", "Restock policy simulation", "Simulasi kebijakan restock"]],
    coffee: [["coffee-1", "Dashboard", "Dasbor"], ["coffee-2", "Business analytics", "Analitik bisnis"], ["coffee-3", "Transactions", "Transaksi"]],
    myayoda: [["myayoda-1", "Home, high fidelity", "Beranda, high fidelity"], ["myayoda-2", "Booking calendar", "Kalender booking"], ["myayoda-3", "Low-fidelity wireframe", "Wireframe low fidelity"]],
    waste2farm: [["waste2farm-1", "Case study page", "Halaman studi kasus"], ["waste2farm-2", "Key app screens", "Layar utama aplikasi"], ["waste2farm-3", "Problem and solution", "Masalah dan solusi"]],
    envision: [["envision-1", "Home", "Beranda"], ["envision-2", "Frame collection", "Koleksi frame"], ["envision-3", "Order form", "Form pemesanan"]],
  };
  const dlg = $("#gallery"), gImg = $("#gallery-img"), gCap = $("#gallery-cap"), gPos = $("#gallery-pos");
  let set = null, idx = 0, title = "";
  function show() {
    const [file, en, id] = set[idx];
    gImg.src = `assets/img/${file}.webp`;
    gImg.alt = `${title}: ${lang === "id" ? id : en}`;
    gCap.textContent = `${title} · ${lang === "id" ? id : en}`;
    gPos.textContent = `${idx + 1} ${t("g.of")} ${set.length}`;
  }
  $$("[data-gallery]").forEach(b => b.addEventListener("click", () => {
    set = G[b.dataset.gallery]; idx = 0;
    title = $(".card__title", b.closest(".card")).textContent;
    show();
    if (typeof dlg.showModal === "function") dlg.showModal(); else window.open(gImg.src, "_blank");
  }));
  dlg.addEventListener("click", e => {
    if (e.target === dlg || e.target.closest("[data-close]")) return dlg.close();
    const s = e.target.closest("[data-step]");
    if (s) { idx = (idx + Number(s.dataset.step) + set.length) % set.length; show(); }
  });
  dlg.addEventListener("keydown", e => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      idx = (idx + (e.key === "ArrowRight" ? 1 : -1) + set.length) % set.length; show();
    }
  });

  /* ---------------- copy email ---------------- */
  $$("[data-copy]").forEach(btn => btn.addEventListener("click", async () => {
    const label = $(".copy__label", btn);
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.classList.add("is-done"); label.textContent = t("contact.copied");
      setTimeout(() => { btn.classList.remove("is-done"); label.textContent = t("contact.copy"); }, 2200);
    } catch (_) { location.href = "mailto:" + btn.dataset.copy; }
  }));

  $("#year").textContent = new Date().getFullYear();
})();
