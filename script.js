/* ==========================================================
   DATA PROFIL, SKILL, PROYEK & SERTIFIKAT (BISA KAMU EDIT)
   ========================================================== */
const EMAIL_TUJUAN = "krisnaraka2010@gmail.com";

const codingSkills = [
  { nama: "HTML", ket: "Struktur & Semantik Web", level: 2, icon: "fab fa-html5", color: "#e34f26" },
  { nama: "CSS", ket: "Styling & Layout Responsif", level: 1, icon: "fab fa-css3-alt", color: "#1572b6" },
  { nama: "JavaScript", ket: "DOM & Interaktivitas Web", level: 1, icon: "fab fa-js", color: "#f7df1e" },
  { nama: "Java", ket: "Pemrograman Berorientasi Objek", level: 1, icon: "fab fa-java", color: "#f89820" },
  { nama: "Python", ket: "Logika, Otomatisasi & Dasar AI", level: 2, icon: "fab fa-python", color: "#3776ab" }
];

const editSkills = [
  { nama: "Logo Edit", ket: "Desain Logo & Identitas Visual", level: 1, icon: "fas fa-pen-nib", color: "#c084fc" },
  { nama: "Video Edit", ket: "Editing Konten YouTube Oceload", level: 2, icon: "fas fa-film", color: "#fb7185" },
  { nama: "Animasi Edit", ket: "Transisi & Motion Visual", level: 1, icon: "fas fa-wand-magic-sparkles", color: "#38bdf8" }
];

const DEFAULT_IMG = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80";

const proyek = [
  {
    kategori: "Web Development",
    judul: "Website Portfolio",
    singkat: "Belajar membuat Website Portfolio sejak dini",
    detail: "Website portofolio pribadi yang dibuat untuk memperkenalkan diri, menampilkan keterampilan, serta mendokumentasikan berbagai proyek yang telah dikerjakan. Proyek ini bertujuan untuk mengembangkan kemampuan dalam HTML, CSS, dan JavaScript sekaligus membangun personal branding di dunia digital.",
    gambar: "Images/Portfolio.jpg",
    fallback: DEFAULT_IMG,
    tags: ["HTML", "CSS", "JavaScript"],
    demoUrl: ""
  },
  {
    kategori: "Proyek Lingkungan",
    judul: "Penanaman Kangkung",
    singkat: "Menanam kangkung pada tong sampah",
    detail: "Kegiatan penanaman kangkung menggunakan tong sampah sebagai media tanam alternatif. Proyek ini bertujuan untuk mempelajari cara menanam dan merawat tanaman, mengamati proses pertumbuhannya, serta meningkatkan kreativitas dalam memanfaatkan barang bekas menjadi sesuatu yang bermanfaat.",
    gambar: "Images/Kangkung.png",
    fallback: DEFAULT_IMG,
    tags: ["Budidaya", "Daur Ulang Media Tanam"],
    demoUrl: ""
  },
  {
    kategori: "Proyek Budidaya",
    judul: "Penanaman Cabai",
    singkat: "Menanam cabai pada 10 Polybag",
    detail: "Kegiatan budidaya tanaman cabai menggunakan 10 polybag sebagai media tanam. Proyek ini meliputi persiapan media tanam, penanaman bibit, penyiraman, dan perawatan tanaman. Melalui kegiatan ini, saya belajar tentang proses budidaya tanaman, kedisiplinan, serta pemanfaatan lahan secara efektif.",
    gambar: "Images/Cabai.png",
    fallback: DEFAULT_IMG,
    tags: ["Pertanian", "10 Polybag"],
    demoUrl: ""
  },
  {
    kategori: "Artificial Intelligence",
    judul: "Belajar Dicoding",
    singkat: "Mempelajari AI lebih mendalam lewat Dicoding",
    detail: "Kegiatan pembelajaran melalui platform Dicoding untuk memperdalam pengetahuan di bidang teknologi, khususnya Artificial Intelligence (AI). Pembelajaran ini bertujuan untuk memahami konsep dasar kecerdasan buatan, mengenal penerapannya dalam kehidupan sehari-hari, serta mengembangkan keterampilan digital secara mandiri.",
    gambar: "Images/Dicoding.jpg",
    fallback: DEFAULT_IMG,
    tags: ["Dicoding", "Artificial Intelligence"],
    demoUrl: ""
  },
  {
    kategori: "Game Web Interaktif",
    judul: "Website Gunting Batu Kertas",
    singkat: "Belajar membuat Website game gunting batu kertas sendiri",
    detail: "Proyek pembuatan permainan Gunting, Batu, Kertas berbasis website yang memungkinkan pengguna bermain melawan komputer. Proyek ini dibuat untuk mempelajari HTML, CSS, dan JavaScript, sekaligus melatih logika pemrograman, penggunaan percabangan, serta pembuatan fitur interaktif dalam sebuah website.",
    gambar: "Images/RPS.png",
    fallback: DEFAULT_IMG,
    tags: ["HTML", "CSS", "JavaScript Game"],
    demoUrl: "https://oceload.github.io/Ekstra-AI---Krisna/",
    demoLabel: "Mainkan Demo Game"
  },
  {
    kategori: "Web AI Interaktif",
    judul: "Website AI Expression",
    singkat: "Belajar membuat Website AI Expression",
    detail: "Proyek pengembangan website berbasis kecerdasan buatan yang bertujuan untuk mempelajari penerapan teknologi AI dalam aplikasi web interaktif. Proyek ini menjadi sarana untuk memahami cara kerja model AI, mengintegrasikan teknologi machine learning, serta mengembangkan kemampuan pemrograman dan pemecahan masalah.",
    gambar: "Images/Expression.png",
    fallback: DEFAULT_IMG,
    tags: ["Artificial Intelligence", "Machine Learning", "Web App"],
    demoUrl: "https://oceload.github.io/AI-Expresion-Oceload-/",
    demoLabel: "Coba Demo AI Expression"
  }
];

const sertifikat = [
  {
    penerbit: "Dicoding",
    tahun: "2026",
    judul: "Belajar dasar AI",
    singkat: "Diterbitkan Dicoding, Tahun 2026",
    detail: "Sertifikat yang diperoleh setelah mengikuti pembelajaran dasar Artificial Intelligence (AI) melalui Dicoding pada tahun 2026. Pembelajaran ini memberikan pemahaman mengenai konsep dasar kecerdasan buatan, cara kerjanya, serta penerapannya dalam berbagai bidang kehidupan dan perkembangan teknologi modern.",
    gambar: "Images/Sertifikat1.png",
    fallback: DEFAULT_IMG,
    tags: ["Dicoding", "2026", "Dasar AI"]
  },
  {
    penerbit: "Dicoding",
    tahun: "2026",
    judul: "Introduction to Financial Literacy",
    singkat: "Diterbitkan Dicoding, Tahun 2026",
    detail: "Sertifikat yang diperoleh setelah mengikuti pembelajaran mengenai literasi keuangan pada tahun 2026. Materi ini membantu meningkatkan pemahaman tentang pengelolaan keuangan, penyusunan anggaran, kebiasaan menabung, serta pentingnya mengambil keputusan keuangan secara bijak dan bertanggung jawab.",
    gambar: "Images/Sertifikat2.png",
    fallback: DEFAULT_IMG,
    tags: ["Dicoding", "2026", "Financial Literacy"]
  },
  {
    penerbit: "Dicoding",
    tahun: "2026",
    judul: "Memulai Pemrograman dengan Python",
    singkat: "Diterbitkan Dicoding, Tahun 2026",
    detail: "Sertifikat yang diperoleh setelah mempelajari dasar-dasar pemrograman menggunakan bahasa Python melalui Dicoding pada tahun 2026. Pembelajaran ini mencakup pengenalan sintaks, variabel, tipe data, operator, percabangan, dan perulangan sebagai fondasi untuk mengembangkan kemampuan pemrograman.",
    gambar: "Images/Sertifikat3.png",
    fallback: DEFAULT_IMG,
    tags: ["Dicoding", "2026", "Python"]
  },
  {
    penerbit: "SMPN 29 Gresik",
    tahun: "2026",
    judul: "Prestasi Akademik",
    singkat: "Diterbitkan SMPN 29 Gresik, Tahun 2026",
    detail: "Sertifikat penghargaan yang berkaitan dengan pencapaian di bidang akademik. Sertifikat ini menjadi bentuk apresiasi atas usaha dan pencapaian dalam kegiatan pendidikan, sekaligus motivasi untuk terus meningkatkan prestasi, mengembangkan potensi diri, dan mempertahankan semangat belajar.",
    gambar: "Images/Akademis.jpg",
    fallback: DEFAULT_IMG,
    tags: ["SMPN 29 Gresik", "2026", "Akademik"]
  },
  {
    penerbit: "SMPN 29 Gresik",
    tahun: "2026",
    judul: "Tes Kemampuan Akademik",
    singkat: "Diterbitkan SMPN 29 Gresik, Tahun 2026",
    detail: "Sertifikat yang berkaitan dengan pelaksanaan Tes Kemampuan Akademik (TKA). Sertifikat ini menjadi dokumentasi pengalaman akademik dan dapat digunakan sebagai bukti keikutsertaan atau hasil tes sesuai dengan keterangan pada dokumen asli. Pengalaman ini juga menjadi motivasi untuk terus mengembangkan kemampuan berpikir kritis dan pemahaman akademik.",
    gambar: "Images/TKA.jpg",
    fallback: DEFAULT_IMG,
    tags: ["SMPN 29 Gresik", "2026", "TKA"]
  },
  {
    penerbit: "Sololearn",
    tahun: "2026",
    judul: "Introduction to HTML",
    singkat: "Diterbitkan Sololearn, 25 November 2026",
    detail: "Sertifikat kelulusan kursus Introduction to HTML dari Sololearn yang diterbitkan pada 25 November 2026 (ID Sertifikat: CC-DFWENLLK). Membuktikan pemahaman teoretis dan praktis mengenai struktur dasar dokumen HTML, elemen semantik, form, dan penyusunan kerangka halaman web.",
    gambar: "Images/HTML.jpg",
    fallback: DEFAULT_IMG,
    tags: ["Sololearn", "25 Nov 2026", "ID: CC-DFWENLLK", "HTML"]
  },
  {
    penerbit: "Sololearn",
    tahun: "2026",
    judul: "Introduction to CSS",
    singkat: "Diterbitkan Sololearn, 30 November 2026",
    detail: "Sertifikat kelulusan kursus Introduction to CSS dari Sololearn yang diterbitkan pada 30 November 2026 (ID Sertifikat: CC-JBUFIYLC). Membuktikan pemahaman teoretis dan praktis dalam mengatur tampilan visual, warna, tipografi, box model, serta tata letak halaman web menggunakan CSS.",
    gambar: "Images/CSS.jpg",
    fallback: DEFAULT_IMG,
    tags: ["Sololearn", "30 Nov 2026", "ID: CC-JBUFIYLC", "CSS"]
  }
];

/* ==========================================================
   KODE PROGRAM UI, DARK/LIGHT MODE & SEARCH PORTOFOLIO
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const savedTheme = localStorage.getItem("portfolioTheme");

  function applyTheme(mode) {
    if (mode === "light") {
      document.body.classList.add("light-mode");
      themeIcon.className = "fas fa-moon";
    } else {
      document.body.classList.remove("light-mode");
      themeIcon.className = "fas fa-sun";
    }
    localStorage.setItem("portfolioTheme", mode);
  }

  applyTheme(savedTheme === "light" ? "light" : "dark");

  themeToggle?.addEventListener("click", () => {
    const isLight = document.body.classList.contains("light-mode");
    applyTheme(isLight ? "dark" : "light");
  });

  const levelLabel = ["", "Pemula", "Menengah", "Ahli"];
  const levelWidth = [0, 35, 68, 95];

  function renderSkillCards(list, targetId) {
    const container = document.getElementById(targetId);
    if (!container) return;
    container.innerHTML = list
      .map(
        (s) => `
      <div class="skill-card searchable-target">
        <div class="skill-top">
          <div class="skill-info">
            <div class="lang-icon-box" style="background: ${s.color}20; color: ${s.color};">
              <i class="${s.icon}"></i>
            </div>
            <div>
              <h4>${s.nama}</h4>
              <span>${s.ket}</span>
            </div>
          </div>
          <span class="skill-level-badge">${levelLabel[s.level]}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" data-width="${levelWidth[s.level]}%"></div>
        </div>
      </div>`
      )
      .join("");
  }

  renderSkillCards(codingSkills, "codingSkillsGrid");
  renderSkillCards(editSkills, "editingSkillsGrid");

  const projectsGrid = document.getElementById("projectsGrid");
  if (projectsGrid) {
    projectsGrid.innerHTML = proyek
      .map(
        (p, i) => `
      <article class="project-card reveal searchable-target" id="proyek-item-${i}" data-type="proyek" data-index="${i}">
        <div class="project-thumb">
          <img src="${p.gambar}" onerror="this.onerror=null;this.src='${p.fallback || DEFAULT_IMG}';" alt="${p.judul}" />
          ${p.demoUrl ? `<span class="live-demo-pill"><i class="fas fa-circle" style="font-size:7px;"></i> Live Demo</span>` : ""}
          <div class="project-overlay">
            <span><i class="fas fa-eye"></i> Lihat Detail</span>
          </div>
        </div>
        <div class="project-body">
          <span class="project-cat">${p.kategori}</span>
          <h3>${p.judul}</h3>
          <p>${p.singkat}</p>
          <div class="project-footer-link">
            <span>Baca selengkapnya →</span>
            ${
              p.demoUrl
                ? `<a href="${p.demoUrl}" target="_blank" rel="noopener" onclick="event.stopPropagation()">Coba Demo <i class="fas fa-arrow-up-right-from-square"></i></a>`
                : ""
            }
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  const certificatesGrid = document.getElementById("certificatesGrid");
  if (certificatesGrid) {
    certificatesGrid.innerHTML = sertifikat
      .map(
        (s, i) => `
      <article class="cert-card reveal searchable-target" id="sertifikat-item-${i}" data-type="sertifikat" data-index="${i}">
        <div class="cert-thumb">
          <img src="${s.gambar}" onerror="this.onerror=null;this.src='${s.fallback || DEFAULT_IMG}';" alt="${s.judul}" />
          <span class="cert-year">${s.tahun}</span>
        </div>
        <div class="cert-body">
          <span class="cert-issuer">${s.penerbit}</span>
          <h3>${s.judul}</h3>
        </div>
      </article>`
      )
      .join("");
  }

  // Modal Pop-up
  const modal = document.getElementById("detailModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalImg = document.getElementById("modalImg");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalMeta = document.getElementById("modalMeta");
  const modalActions = document.getElementById("modalActions");

  function openModal(type, index) {
    const item = type === "proyek" ? proyek[index] : sertifikat[index];
    if (!item || !modal) return;
    modalImg.src = item.gambar;
    modalImg.onerror = () => {
      modalImg.onerror = null;
      modalImg.src = item.fallback || DEFAULT_IMG;
    };
    modalBadge.textContent = type === "proyek" ? item.kategori : `${item.penerbit} • ${item.tahun}`;
    modalTitle.textContent = item.judul;
    modalDesc.textContent = item.detail;
    modalMeta.innerHTML = item.tags.map((tag) => `<span class="meta-tag">${tag}</span>`).join("");

    if (item.demoUrl) {
      modalActions.innerHTML = `
        <a href="${item.demoUrl}" target="_blank" rel="noopener" class="btn btn-primary">
          <i class="fas fa-play"></i> ${item.demoLabel || "Buka Demo Website"}
        </a>
      `;
    } else {
      modalActions.innerHTML = "";
    }

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
  }

  document.addEventListener("click", (e) => {
    const card = e.target.closest("[data-type][data-index]");
    if (card) openModal(card.dataset.type, card.dataset.index);
  });

  modalCloseBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Fitur Searching & Highlight Aman
  const searchInput = document.getElementById("portfolioSearchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const searchResultsPanel = document.getElementById("searchResultsPanel");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&")
      .replace(/</g, "<")
      .replace(/>/g, ">")
      .replace(/"/g, """)
      .replace(/'/g, "'");
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function highlightText(text, query) {
    const safeText = escapeHtml(text);
    if (!query) return safeText;
    const regex = new RegExp(`(${escapeRegExp(escapeHtml(query))})`, "gi");
    return safeText.replace(regex, `<mark class="search-mark">$1</mark>`);
  }

  function clearPageMarks() {
    document.querySelectorAll("mark.search-mark").forEach((mark) => {
      const parent = mark.parentNode;
      if (!parent) return;
      parent.replaceChild(document.createTextNode(mark.textContent), mark);
      parent.normalize();
    });
    document.querySelectorAll("span[data-search-wrap]").forEach((span) => {
      const parent = span.parentNode;
      if (!parent) return;
      while (span.firstChild) parent.insertBefore(span.firstChild, span);
      parent.removeChild(span);
      parent.normalize();
    });
  }

  function markMatchesOnPage(query) {
    clearPageMarks();
    if (!query) return;
    const regex = new RegExp(`(${escapeRegExp(query)})`, "gi");
    const targets = document.querySelectorAll("section .searchable-target, section h2, section h3, section h4, section h5, section p");

    targets.forEach((el) => {
      if (el.closest("#searchResultsPanel") || el.closest("#detailModal")) return;
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const textNodes = [];
      let node;
      while ((node = walker.nextNode())) {
        if (
          node.nodeValue &&
          regex.test(node.nodeValue) &&
          node.parentElement &&
          node.parentElement.tagName !== "MARK" &&
          !node.parentElement.hasAttribute("data-search-wrap")
        ) {
          textNodes.push(node);
        }
      }
      textNodes.forEach((tNode) => {
        const span = document.createElement("span");
        span.setAttribute("data-search-wrap", "true");
        span.innerHTML = highlightText(tNode.nodeValue, query);
        tNode.parentNode.replaceChild(span, tNode);
      });
    });
  }

  function buildSearchIndex() {
    const entries = [
      {
        sectionLabel: "Beranda",
        title: "Krisna Raka Pratama",
        text: "Pelajar, Programmer, Creative Editor di SMK Krian 1 Sidoarjo, aktif di Klub Robotika dan AI.",
        targetSelector: "#beranda",
        modalType: null,
        modalIndex: null
      },
      {
        sectionLabel: "Tentang Saya",
        title: "Perjalanan Belajar & Kanal Oceload",
        text: "Belajar pemrograman melalui Petani Kode dan Kelas Terbuka di YouTube, kanal YouTube Oceload, hobi volleyball dan game, domisili Sidoarjo.",
        targetSelector: "#tentang",
        modalType: null,
        modalIndex: null
      },
      ...codingSkills.map((s) => ({
        sectionLabel: "Keahlian • Coding Skill",
        title: `${s.nama} (${levelLabel[s.level]})`,
        text: `${s.nama} — ${s.ket}`,
        targetSelector: "#kemampuan",
        modalType: null,
        modalIndex: null
      })),
      ...editSkills.map((s) => ({
        sectionLabel: "Keahlian • Edit Skill",
        title: `${s.nama} (${levelLabel[s.level]})`,
        text: `${s.nama} — ${s.ket}`,
        targetSelector: "#kemampuan",
        modalType: null,
        modalIndex: null
      })),
      {
        sectionLabel: "Pendidikan SMK",
        title: "SMK Krian 1 Sidoarjo",
        text: "Pemrograman Web & Logika, Klub Robotika & AI, Komputer & Jaringan Dasar, Editing & Konten Digital.",
        targetSelector: "#pendidikan",
        modalType: null,
        modalIndex: null
      },
      ...proyek.map((p, idx) => ({
        sectionLabel: "Proyek",
        title: p.judul,
        text: `${p.kategori} — ${p.singkat}. ${p.detail}`,
        targetSelector: `#proyek-item-${idx}`,
        modalType: "proyek",
        modalIndex: idx
      })),
      ...sertifikat.map((s, idx) => ({
        sectionLabel: "Sertifikat",
        title: s.judul,
        text: `${s.penerbit} (${s.tahun}) — ${s.singkat}. ${s.detail}`,
        targetSelector: `#sertifikat-item-${idx}`,
        modalType: "sertifikat",
        modalIndex: idx
      }))
    ];
    return entries;
  }

  const searchIndex = buildSearchIndex();

  function runSearch(rawQuery) {
    const query = rawQuery.trim();
    clearSearchBtn?.classList.toggle("visible", query.length > 0);
    markMatchesOnPage(query);

    if (!searchResultsPanel) return;
    if (!query) {
      searchResultsPanel.classList.remove("active");
      searchResultsPanel.innerHTML = "";
      return;
    }

    const qLower = query.toLowerCase();
    const matches = searchIndex.filter(
      (item) =>
        item.title.toLowerCase().includes(qLower) ||
        item.text.toLowerCase().includes(qLower) ||
        item.sectionLabel.toLowerCase().includes(qLower)
    );

    searchResultsPanel.classList.add("active");

    if (matches.length === 0) {
      searchResultsPanel.innerHTML = `
        <div class="search-empty">
          Tidak ditemukan kecocokan untuk kata <strong>"${escapeHtml(query)}"</strong>. Coba kata kunci lain seperti <em>sololearn</em>, <em>python</em>, atau <em>dicoding</em>.
        </div>
      `;
      return;
    }

    searchResultsPanel.innerHTML = `
      <div class="search-summary">
        <span>Ditemukan <strong>${matches.length}</strong> bagian/item untuk kata <strong>"${escapeHtml(query)}"</strong></span>
        <span>Lokasi ditandai di halaman</span>
      </div>
      <div class="search-list">
        ${matches
          .map(
            (m, i) => `
          <div class="search-result-item">
            <div>
              <span class="result-location-tag"><i class="fas fa-location-dot"></i> Lokasi: ${highlightText(m.sectionLabel, query)}</span>
              <div class="result-title">${highlightText(m.title, query)}</div>
              <div class="result-snippet">${highlightText(m.text, query)}</div>
            </div>
            <button type="button" class="jump-btn" data-jump-idx="${i}">
              Lihat Lokasi <i class="fas fa-arrow-down-right"></i>
            </button>
          </div>`
          )
          .join("")}
      </div>
    `;

    searchResultsPanel.querySelectorAll(".jump-btn").forEach((btn, i) => {
      btn.addEventListener("click", () => {
        const targetItem = matches[i];
        const el = document.querySelector(targetItem.targetSelector) || document.querySelector("#sertifikat");
        if (el) {
          el.classList.add("visible");
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          el.classList.add("search-focus-highlight");
          setTimeout(() => el.classList.remove("search-focus-highlight"), 2200);
        }
        if (targetItem.modalType) {
          setTimeout(() => openModal(targetItem.modalType, targetItem.modalIndex), 450);
        }
      });
    });
  }

  searchInput?.addEventListener("input", (e) => runSearch(e.target.value));
  clearSearchBtn?.addEventListener("click", () => {
    searchInput.value = "";
    runSearch("");
    searchInput.focus();
  });

  // Baca Selengkapnya, Menu HP, Scroll Reveal & Kontak
  const readMoreBtn = document.getElementById("readMoreBtn");
  const aboutMore = document.getElementById("aboutMore");

  readMoreBtn?.addEventListener("click", () => {
    const isOpen = aboutMore?.classList.toggle("open");
    readMoreBtn.innerHTML = isOpen
      ? '<span>Sembunyikan</span> <i class="fas fa-chevron-up"></i>'
      : '<span>Baca Selengkapnya</span> <i class="fas fa-chevron-down"></i>';
  });

  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  hamburger?.addEventListener("click", () => navMenu?.classList.toggle("open"));
  navLinks.forEach((link) => {
    link.addEventListener("click", () => navMenu?.classList.remove("open"));
  });

  const revealElements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          if (entry.target.classList.contains("skill-category")) {
            entry.target.querySelectorAll(".progress-fill").forEach((bar) => {
              bar.style.width = bar.getAttribute("data-width");
            });
          }
        }
      });
    },
    { threshold: 0.14 }
  );
  revealElements.forEach((el) => observer.observe(el));

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  copyEmailBtn?.addEventListener("click", () => {
    navigator.clipboard?.writeText(EMAIL_TUJUAN).then(() => {
      copyEmailBtn.innerHTML = '<i class="fas fa-check"></i> Tersalin!';
      setTimeout(() => {
        copyEmailBtn.innerHTML = '<i class="far fa-copy"></i> Salin Email';
      }, 2000);
    });
  });

  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const subjek = f.get("subjek") || "Pesan dari " + f.get("nama");
    const isi = `Nama: ${f.get("nama")}\nEmail: ${f.get("email")}\n\n${f.get("pesan")}`;
    location.href = `mailto:${EMAIL_TUJUAN}?subject=${encodeURIComponent(subjek)}&body=${encodeURIComponent(isi)}`;
    if (formFeedback) formFeedback.textContent = "Membuka aplikasi email kamu...";
  });
});
