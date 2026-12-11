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
    "nav.about": "Tentang", "nav.work": "Karya", "nav.certs": "Sertifikat", "nav.contact": "Kontak",
    "certs.title": "Sertifikat", "f.comp": "Kompetisi", "f.ws": "Workshop & Seminar", "f.vol": "Volunteer",
    "k.comp": "Kompetisi", "k.ws": "Workshop", "k.vol": "Volunteer",
    "d.ux": "Agu – Sep 2026", "d.cf": "Jul – Sep 2026", "d.h2": "10 Agu 2026", "d.h1": "27 Jul 2026",
    "d.bs": "24 – 26 Okt 2025", "d.if": "Sep 2026", "d.tf": "Jul 2026", "d.vw": "2 Agu 2026", "d.va": "12 Jul 2026",
    "ct.vw": "Bermain bersama Opa & Oma Panti Wreda Griya Nugraha",
    "ct.va": "Melukis celengan bersama adik-adik Panti Asuhan Al-Husna",
    "cert.view": "Lihat sertifikat",
    "hero.line": "Mahasiswi Computer Science di BINUS University yang juga aktif sebagai Content Creator. Memiliki ketertarikan dalam UI/UX Design, pemrograman C, struktur data, dan database.",
    "hero.cta": "Lihat karya saya", "hero.talk": "Hubungi saya",
    "st.creator": "Content Creator @ BINUS", "st.c": "C & Struktur Data", "st.ux": "Desain UI/UX",
    "about.title": "Halo, saya Devina.",
    "about.p1": "Saya mahasiswi Computer Science semester 3 di BINUS University. Fokus utama saya adalah desain UI/UX, pemrograman C, struktur data, dan database.",
    "about.p2": "Saya sudah mendesain antarmuka aplikasi di Figma dari wireframe sampai prototipe, menulis program C dengan struct, linked list, hash table, heap, BST/AVL tree, Trie, dan algoritma sorting seperti merge sort, serta membangun database MySQL dengan tabel yang saling berelasi dan foreign key. Selain kuliah, saya bekerja sebagai Content Creator di BINUS.",
    "s1.t": "C & Struktur Data", "s1.d": "Struct, linked list, hash table, tree, dan algoritma sorting dengan C.",
    "s2.t": "Database", "s2.d": "Desain tabel relasional, foreign key, dan CRUD dengan MySQL dan SQLite.",
    "s3.t": "Desain UI/UX", "s3.d": "Wireframe, prototipe Figma, dan studi kasus UX.",
    "s1.n": "2 proyek", "s2.n": "2 proyek", "s3.n": "3 proyek",
    "s1.l": "Lihat proyek C", "s2.l": "Lihat proyek database", "s3.l": "Lihat proyek UI/UX",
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
  const EN = { "cert.view": "View certificate", "contact.copied": "Copied!", "g.of": "of", "theme.toDark": "Switch to dark mode", "theme.toLight": "Switch to light mode" };
  $$("[data-i18n]").forEach(el => { EN[el.dataset.i18n] = el.textContent; });
  let lang = "en";
  const t = k => (lang === "id" ? ID[k] : EN[k]) ?? EN[k] ?? k;
  const labelCerts = () => $$(".cert").forEach(c => $(".cert__media", c).setAttribute("aria-label", `${t("cert.view")}: ${$(".cert__title", c).textContent}`));
  function setLang(next) {
    lang = next;
    document.documentElement.lang = next;
    $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === next)));
    labelCerts();
    store.set("lang", next);
    const tg = document.getElementById("theme-toggle");
    if (tg) tg.setAttribute("aria-label", document.documentElement.dataset.theme === "dark" ? t("theme.toLight") : t("theme.toDark"));
  }
  const savedLang = store.get("lang") || ((navigator.language || "").toLowerCase().startsWith("id") ? "id" : "en");
  if (savedLang !== "en") setLang(savedLang);
  labelCerts();
  $$(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

  /* ---------------- dark mode ---------------- */
  const toggle = $("#theme-toggle");
  const BAR = { light: "#dbe8f3", dark: "#0a1120" };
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

  /* ---------------- open at the top; in-page links scroll without leaving #section in the address ---------------- */
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const toTop = () => { if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" }); };
  toTop();
  addEventListener("load", toTop);
  addEventListener("pageshow", e => { if (e.persisted) toTop(); });
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.classList.contains("skip") || e.defaultPrevented) return;
    const target = a.getAttribute("href") === "#" ? document.body : document.querySelector(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    history.replaceState(null, "", location.pathname + location.search);
  });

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
  $$(".filters").forEach(group => {
    const list = $("[data-list]", group.closest("section"));
    $$("button", group).forEach(btn => btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      $$("button", group).forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
      list.classList.toggle("is-filtered", f !== "all");
      $$(":scope > [data-cat]", list).forEach(c => { c.hidden = f !== "all" && !c.dataset.cat.split(" ").includes(f); });
    }));
  });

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
    const b = $(`#work .filters button[data-filter="${a.dataset.jump}"]`);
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
  let set = null, idx = 0;
  function show() {
    const it = set[idx], cap = it.cap();
    gImg.src = it.src;
    gImg.alt = cap;
    gCap.textContent = cap;
    gPos.textContent = `${idx + 1} ${t("g.of")} ${set.length}`;
  }
  function open() {
    show();
    if (typeof dlg.showModal === "function") dlg.showModal(); else window.open(gImg.src, "_blank");
  }
  $$("[data-gallery]").forEach(b => b.addEventListener("click", () => {
    const title = $(".card__title", b.closest(".card")).textContent;
    set = G[b.dataset.gallery].map(([file, en, id]) => ({ src: `assets/img/${file}.webp`, cap: () => `${title} · ${lang === "id" ? id : en}` }));
    idx = 0; open();
  }));
  $$("[data-cert]").forEach(b => b.addEventListener("click", () => {
    const shown = $$(".cert").filter(c => !c.hidden);
    set = shown.map(c => ({ src: c.dataset.full, cap: () => `${$(".cert__title", c).textContent} · ${$(".cert__org", c).textContent}` }));
    idx = shown.indexOf(b.closest(".cert")); open();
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
