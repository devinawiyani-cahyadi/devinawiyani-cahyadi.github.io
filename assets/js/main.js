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
    "hero.line": "Mahasiswi Computer Science sekaligus Content Creator di BINUS University. Jago bahasa C, berpikir lewat struktur data, dan membangun aplikasi web yang tampil secantik cara kerjanya.",
    "hero.cta": "Lihat karya saya", "hero.talk": "Yuk, ngobrol",
    "st.creator": "Content Creator @ BINUS", "st.c": "C & Struktur Data",
    "about.title": "Pola pikir engineer, mata seorang kreator.",
    "about.p1": "Saya Devina, mahasiswi Computer Science semester 3 di BINUS University. Fondasi saya adalah bahasa C: saya sudah menulis program yang memuat ribuan data ke dalam struct, mengurutkan dan mencarinya dengan algoritma buatan sendiri, serta menyimpan satu kamus utuh di dalam Trie yang saya bangun dari nol.",
    "about.p2": "Dari sana saya terus naik level: prediksi berbasis machine learning dengan Python, dasbor berbasis database dengan PHP dan MySQL, serta antarmuka yang dirancang di Figma sebelum satu baris kode ditulis. Membuat konten mengajarkan saya bahwa karya yang hebat harus langsung dipahami dalam hitungan detik, dan insting itu saya bawa ke setiap aplikasi yang saya buat.",
    "s1.t": "Fondasi yang kuat", "s1.d": "Pemrograman C dan struktur data: Trie, struct, rekursi, sorting, searching, dan memori dinamis dengan malloc.",
    "s2.t": "Membangun full-stack", "s2.d": "Python dan Flask, PHP dan MySQL, JavaScript, serta model machine learning yang mengubah riwayat penjualan menjadi keputusan restock.",
    "s3.t": "Desain & storytelling", "s3.d": "Prototipe Figma, studi kasus UX, dan kepekaan seorang content creator tentang apa yang membuat orang berhenti dan melihat.",
    "cr.title": "Content Creator di BINUS University.",
    "cr.text": "Di luar coding, saya membuat konten untuk BINUS University, mengubah momen-momen kampus menjadi konten yang bikin orang berhenti scroll. Di sinilah saya mengasah hal yang dibutuhkan setiap produk: kejelasan, timing, dan tahu persis sedang bicara dengan siapa.",
    "work.title": "Karya pilihan",
    "f.all": "Semua", "f.web": "Aplikasi web", "f.c": "C & Struktur Data",
    "t.web": "Aplikasi web", "t.mobile": "Konsep aplikasi mobile", "t.site": "Website", "t.c": "Program C", "t.algo": "Algoritma", "t.ds": "Struktur Data",
    "l.app": "Buka aplikasi", "l.video": "Video demo", "l.code": "Kode sumber", "l.live": "Situs live",
    "l.proto": "Coba prototipe", "l.case": "Studi kasus", "l.figma": "Prototipe Figma", "l.site": "Kunjungi situs",
    "p1.lede": "Prediksi stok pintar untuk ritel produk segar.",
    "p1.desc": "Unggah riwayat penjualan toko, lalu FreshRetail memprediksi permintaan setiap produk, merekomendasikan jumlah restock, dan memberi peringatan sebelum rak kosong. Model ensemble LightGBM dan CatBoost-nya, yang dilatih dengan dataset FreshRetailNet-50K, mencapai WAPE 27,55%, mengalahkan hasil terbaik di paper riset dataset tersebut (29,02%). Versi web-nya berjalan sepenuhnya di browser lewat Pyodide.",
    "p2.lede": "Satu dasbor untuk menjalankan seluruh jaringan coffee shop.",
    "p2.desc": "Kelola brand, kota, gerai, produk, dan transaksi harian di satu tempat. Setiap tambah, ubah, dan hapus langsung tersimpan ke MySQL, dengan proteksi foreign key yang menjaga data saling terhubung tetap utuh. ID dibuat otomatis, revenue dihitung per transaksi, dan halaman analitik membandingkan brand, gerai, serta kompetitor.",
    "p3.lede": "Booking janji temu klinik dalam beberapa ketukan.",
    "p3.desc": "Pasien memilih tanggal dan jam, mengonfirmasi, lalu mendapat tiket medis dengan kode QR, pengingat booking, dan halaman Jadwal Saya untuk kunjungan berikutnya, kemudian memberi rating. Dikerjakan dari wireframe low fidelity sampai prototipe web high fidelity yang benar-benar berfungsi.",
    "p4.lede": "Mengubah limbah makanan menjadi nilai untuk pertanian.",
    "p4.desc": "Konsep marketplace yang mempertemukan toko roti, kantin, restoran, dan pasar dengan petani yang membutuhkan bahan kompos terjangkau. Penjual memasang limbah organik per berat dan harga per kilo; petani mencari berdasarkan kategori, jarak, dan rating, lalu memesan, membayar, dan melacak pengiriman. Dirancang di Figma melalui proses design thinking yang lengkap.",
    "p5.lede": "Butik kacamata, dari Figma menjadi kode.",
    "p5.desc": "Lima halaman untuk brand kacamata: beranda, koleksi frame, program loyalitas empat tingkat, tentang, dan form pemesanan yang ringkasan serta totalnya langsung berubah saat pengunjung memilih frame, layanan, dan add-on.",
    "p6.lede": "7.369 restoran, diurutkan dan dicari dengan C murni.",
    "p6.desc": "Program command-line yang memuat CSV berisi 7.369 restoran ke dalam array struct, lalu bisa menampilkan sejumlah baris, mencari berdasarkan kolom, mengurutkan naik atau turun dengan bubble sort buatan sendiri, dan mengekspor hasilnya ke file CSV baru. Semua input divalidasi, dari jumlah baris sampai nama kolom.",
    "p7.lede": "Kamus berbasis Trie, ditulis dari nol dengan C.",
    "p7.desc": "Tambahkan kata slang baru beserta artinya (atau perbarui yang sudah ada), cari kata apa pun secara instan, tampilkan semua kata dengan awalan tertentu, dan jelajahi seluruh kamus secara alfabetis. Dibangun di atas Trie dengan memori dinamis dan traversal rekursif, plus validasi input di setiap menu.",
    "work.more": "Lihat lebih banyak di GitHub",
    "contact.title": "Yuk, ciptakan sesuatu yang layak dibagikan.",
    "contact.sub": "Punya ide, proyek, atau kesempatan menarik? Saya senang mendengarnya.",
    "contact.copy": "Salin email", "contact.copied": "Tersalin!",
    "foot.made": "Computer Science · BINUS University · Alam Sutera", "foot.top": "Kembali ke atas",
    "g.of": "dari",
  };
  const EN = { "contact.copied": "Copied!", "g.of": "of" };
  $$("[data-i18n]").forEach(el => { EN[el.dataset.i18n] = el.textContent; });
  let lang = "en";
  const t = k => (lang === "id" ? ID[k] : EN[k]) ?? EN[k] ?? k;
  function setLang(next) {
    lang = next;
    document.documentElement.lang = next;
    $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === next)));
    store.set("lang", next);
  }
  const savedLang = store.get("lang") || ((navigator.language || "").toLowerCase().startsWith("id") ? "id" : "en");
  if (savedLang !== "en") setLang(savedLang);
  $$(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

  /* ---------------- palette ---------------- */
  const THEME = { navy: "#0d1b33", sky: "#dbe8f3", blush: "#f6e3e2" };
  function setPalette(p) {
    document.documentElement.dataset.palette = p;
    $$(".palette button").forEach(b => b.setAttribute("aria-checked", String(b.dataset.palette === p)));
    const m = $('meta[name="theme-color"]'); if (m) m.content = THEME[p];
    store.set("palette", p);
  }
  setPalette(document.documentElement.dataset.palette || "navy");
  $$(".palette button").forEach(b => b.addEventListener("click", () => setPalette(b.dataset.palette)));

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
