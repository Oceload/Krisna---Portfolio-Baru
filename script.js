/* ==========================================================
   DATA PROFIL, SKILL, PROYEK & SERTIFIKAT (BIN / BING)
   ========================================================== */
const EMAIL_TUJUAN = "krisnaraka2010@gmail.com";
const FALLBACK_IMG = "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80";

const uiTranslations = {
  id: {
    pageTitle: "Krisna Raka Pratama — Portofolio Pribadi",
    navHome: "Beranda",
    navAbout: "Tentang",
    navSkills: "Keahlian",
    navEdu: "Pendidikan",
    navProjects: "Proyek",
    navCerts: "Sertifikat",
    navContact: "Kontak",
    searchPlaceholder: "Cari informasi di portofolio (contoh: sololearn, dicoding, python, kangkung, robotika)...",
    heroBadge: "Halo, Selamat Datang 👋",
    heroTitle: 'Saya <span class="highlight">Krisna Raka Pratama</span>',
    heroSubtitle: "Pelajar • Programmer • Creative Editor",
    heroDesc: 'Saya adalah seorang siswa yang saat ini menempuh pendidikan di <strong>SMK Krian 1 Sidoarjo</strong>. Saya memiliki minat yang kuat di bidang teknologi dan selalu antusias mempelajari hal-hal baru, serta aktif mengikuti kegiatan ekstrakurikuler termasuk <strong>Klub Robotika dan AI</strong>.',
    btnProjects: 'Lihat Proyek <i class="fas fa-arrow-right"></i>',
    btnCv: '<i class="fas fa-file-arrow-down"></i> Lihat CV',
    heroFloatingBadge: '<i class="fas fa-robot"></i> Klub Robotika & AI',
    aboutTag: "Tentang Saya",
    aboutTitle: "Kenalan Lebih Dekat dengan Perjalanan Saya",
    aboutP1: 'Saya senang mempelajari hal-hal baru yang berkaitan dengan pemrograman, dan saya belajar melalui berbagai sumber seperti <strong>Petani Kode</strong> serta <strong>Kelas Terbuka</strong> di YouTube.',
    aboutP2: 'Saya juga memiliki ketertarikan untuk menjadi seorang YouTuber karena saya gemar membuat konten dan ingin mendalaminya lebih jauh melalui kanal YouTube saya bernama <strong>Oceload</strong>.',
    hlBorn: "Badung, 28 Des 2010",
    hlHobbyTitle: "Hobi",
    hlHobbyDesc: "Volleyball & Game",
    hlCreator: "YouTube Creator",
    readMore: "Baca Selengkapnya",
    hideMore: "Sembunyikan",
    skillsTag: "Kemampuan & Keahlian",
    skillsTitle: "Keterampilan Teknis & Kreatif",
    skillsDesc: "Kemampuan yang sedang dan sudah saya pelajari dalam pengembangan kode maupun editing kreatif.",
    codingCatTitle: "1. Coding Skill",
    codingCatDesc: "Bahasa pemrograman & teknologi yang dipelajari",
    editingCatTitle: "2. Editing Skill",
    editingCatDesc: "Berbagai jenis editing visual & konten kreatif",
    levelLabel: ["", "Pemula", "Menengah", "Ahli"],
    eduTag: "Latar Belakang Pendidikan",
    eduTitle: "Pendidikan Kejuruan (SMK)",
    eduDesc: "Kompetensi keahlian, ekstrakurikuler, dan materi produktif yang saya pelajari di sekolah.",
    eduYear: "Sekarang • Aktif di Klub Robotika & AI",
    eduSub: "Mendalami Teknologi Informasi, Pemrograman Web, Python, Java & Robotika",
    eduMatHeading: '<i class="fas fa-book-open"></i> Materi & Kegiatan Utama yang Dipelajari:',
    mat1Title: "Pemrograman Web & Logika",
    mat1Desc: "Pembuatan halaman web interaktif dengan HTML, CSS, JavaScript, serta dasar Java & Python.",
    mat2Title: "Klub Robotika & AI",
    mat2Desc: "Ekstrakurikuler teknologi robotik, otomatisasi, dan penerapan kecerdasan buatan.",
    mat3Title: "Komputer & Jaringan Dasar",
    mat3Desc: "Pengenalan hardware komputer, instalasi sistem operasi, dan konfigurasi jaringan.",
    mat4Title: "Editing & Konten Digital",
    mat4Desc: "Pembuatan logo kreatif, editing video, dan animasi konten untuk media digital.",
    projTag: "Karya & Proyek",
    projTitle: "Proyek yang Pernah Dikerjakan",
    projDesc: "Klik pada gambar atau kartu proyek untuk melihat informasi detail dan mencoba demo langsung.",
    viewDetail: '<i class="fas fa-eye"></i> Lihat Detail',
    readMoreCard: "Baca selengkapnya →",
    tryDemoCard: 'Coba Demo <i class="fas fa-arrow-up-right-from-square"></i>',
    defaultDemoLabel: "Buka Demo Website",
    certTag: "Pencapaian & Lisensi",
    certTitle: "Sertifikat & Pelatihan",
    certDesc: "Klik pada sertifikat di bawah untuk melihat pratinjau ukuran penuh dan detailnya.",
    contactTag: "Hubungi Saya",
    contactTitle: "Mari Terhubung & Berkolaborasi",
    contactDesc: "Ada pertanyaan, tawaran kerja sama, atau sekadar ingin menyapa? Tulis pesanmu di sini.",
    contactInfoTitle: "Informasi Kontak",
    contactInfoDesc: "Terbuka untuk diskusi proyek website, kolaborasi editing kreatif, atau sekadar menyapa.",
    emailLabel: "Alamat Email",
    copyEmailBtn: '<i class="far fa-copy"></i> Salin Email',
    copiedEmailBtn: '<i class="fas fa-check"></i> Tersalin!',
    schoolLabel: "Sekolah",
    locLabel: "Alamat / Domisili",
    locValue: "Sidoarjo, Jawa Timur, Indonesia",
    creatorLabel: "Kanal Kreator",
    creatorValue: "YouTube & TikTok: @oceload",
    formTitle: "Kirim Pesan Langsung",
    formNameLabel: "Nama Lengkap",
    formNamePlaceholder: "Masukkan nama Anda...",
    formEmailLabel: "Email Anda",
    formEmailPlaceholder: "nama@email.com",
    formSubjectLabel: "Subjek / Keperluan",
    formSubjectPlaceholder: "Contoh: Pembuatan Website / Kerja Sama",
    formMsgLabel: "Pesan",
    formMsgPlaceholder: "Tuliskan detail pesan Anda di sini...",
    formSubmit: 'Kirim Pesan <i class="fas fa-paper-plane"></i>',
    formOpeningMail: "Membuka aplikasi email kamu...",
    footerText: "© 2026 <strong>Krisna Raka Pratama</strong>. Dibuat dengan HTML, CSS & JavaScript.",
    searchEmpty: 'Tidak ditemukan kecocokan untuk kata <strong>"{q}"</strong>. Coba kata kunci lain seperti <em>sololearn</em>, <em>python</em>, atau <em>dicoding</em>.',
    searchFound: 'Ditemukan <strong>{n}</strong> bagian/item untuk kata <strong>"{q}"</strong>',
    searchMarked: "Lokasi ditandai di halaman",
    searchLocPrefix: "Lokasi",
    jumpBtn: 'Lihat Lokasi <i class="fas fa-arrow-down-right"></i>',
    secHome: "Beranda",
    secAbout: "Tentang Saya",
    secCoding: "Keahlian • Coding Skill",
    secEditing: "Keahlian • Edit Skill",
    secEdu: "Pendidikan SMK",
    secProj: "Proyek",
    secCert: "Sertifikat"
  },
  en: {
    pageTitle: "Krisna Raka Pratama — Personal Portfolio",
    navHome: "Home",
    navAbout: "About",
    navSkills: "Skills",
    navEdu: "Education",
    navProjects: "Projects",
    navCerts: "Certificates",
    navContact: "Contact",
    searchPlaceholder: "Search portfolio info (e.g., sololearn, dicoding, python, kangkung, robotics)...",
    heroBadge: "Hello, Welcome 👋",
    heroTitle: 'I am <span class="highlight">Krisna Raka Pratama</span>',
    heroSubtitle: "Student • Programmer • Creative Editor",
    heroDesc: 'I am a student currently studying at <strong>SMK Krian 1 Sidoarjo</strong>. I have a strong interest in technology, love learning new things, and actively join extracurricular activities including the <strong>Robotics and AI Club</strong>.',
    btnProjects: 'View Projects <i class="fas fa-arrow-right"></i>',
    btnCv: '<i class="fas fa-file-arrow-down"></i> Download CV',
    heroFloatingBadge: '<i class="fas fa-robot"></i> Robotics & AI Club',
    aboutTag: "About Me",
    aboutTitle: "Get to Know My Journey Better",
    aboutP1: 'I enjoy learning new things related to programming, studying from resources like <strong>Petani Kode</strong> and <strong>Kelas Terbuka</strong> on YouTube.',
    aboutP2: 'I also aspire to become a YouTuber because I love creating content and want to explore it further through my YouTube channel called <strong>Oceload</strong>.',
    hlBorn: "Badung, Dec 28, 2010",
    hlHobbyTitle: "Hobbies",
    hlHobbyDesc: "Volleyball & Gaming",
    hlCreator: "YouTube Creator",
    readMore: "Read More",
    hideMore: "Show Less",
    skillsTag: "Skills & Expertise",
    skillsTitle: "Technical & Creative Skills",
    skillsDesc: "Abilities I am currently learning and practicing in software coding and creative editing.",
    codingCatTitle: "1. Coding Skills",
    codingCatDesc: "Programming languages & technologies learned",
    editingCatTitle: "2. Editing Skills",
    editingCatDesc: "Visual & creative content editing skills",
    levelLabel: ["", "Beginner", "Intermediate", "Advanced"],
    eduTag: "Educational Background",
    eduTitle: "Vocational High School (SMK)",
    eduDesc: "Core competencies, extracurriculars, and practical subjects learned at school.",
    eduYear: "Present • Active in Robotics & AI Club",
    eduSub: "Studying Information Technology, Web Programming, Python, Java & Robotics",
    eduMatHeading: '<i class="fas fa-book-open"></i> Main Subjects & Activities Learned:',
    mat1Title: "Web Programming & Logic",
    mat1Desc: "Building interactive web pages with HTML, CSS, JavaScript, plus Java & Python basics.",
    mat2Title: "Robotics & AI Club",
    mat2Desc: "Extracurricular club focused on robotics, automation, and artificial intelligence.",
    mat3Title: "Basic Computer & Networking",
    mat3Desc: "Computer hardware fundamentals, operating system installation, and network setup.",
    mat4Title: "Editing & Digital Content",
    mat4Desc: "Creative logo design, video editing, and motion content for digital media.",
    projTag: "Work & Projects",
    projTitle: "Completed Projects",
    projDesc: "Click on a project image or card to view full details and try live demos.",
    viewDetail: '<i class="fas fa-eye"></i> View Details',
    readMoreCard: "Read more →",
    tryDemoCard: 'Try Demo <i class="fas fa-arrow-up-right-from-square"></i>',
    defaultDemoLabel: "Open Live Demo",
    certTag: "Achievements & Licenses",
    certTitle: "Certificates & Training",
    certDesc: "Click any certificate below to view a full-size preview and details.",
    contactTag: "Contact Me",
    contactTitle: "Let's Connect & Collaborate",
    contactDesc: "Have a question, collaboration offer, or just want to say hi? Send a message here.",
    contactInfoTitle: "Contact Information",
    contactInfoDesc: "Open for website project discussions, creative editing collaborations, or saying hello.",
    emailLabel: "Email Address",
    copyEmailBtn: '<i class="far fa-copy"></i> Copy Email',
    copiedEmailBtn: '<i class="fas fa-check"></i> Copied!',
    schoolLabel: "School",
    locLabel: "Address / Location",
    locValue: "Sidoarjo, East Java, Indonesia",
    creatorLabel: "Creator Channel",
    creatorValue: "YouTube & TikTok: @oceload",
    formTitle: "Send a Direct Message",
    formNameLabel: "Full Name",
    formNamePlaceholder: "Enter your name...",
    formEmailLabel: "Your Email",
    formEmailPlaceholder: "name@email.com",
    formSubjectLabel: "Subject / Purpose",
    formSubjectPlaceholder: "Example: Website Development / Collaboration",
    formMsgLabel: "Message",
    formMsgPlaceholder: "Write your message details here...",
    formSubmit: 'Send Message <i class="fas fa-paper-plane"></i>',
    formOpeningMail: "Opening your email client...",
    footerText: "© 2026 <strong>Krisna Raka Pratama</strong>. Built with HTML, CSS & JavaScript.",
    searchEmpty: 'No matches found for <strong>"{q}"</strong>. Try another keyword like <em>sololearn</em>, <em>python</em>, or <em>dicoding</em>.',
    searchFound: 'Found <strong>{n}</strong> section(s)/item(s) for <strong>"{q}"</strong>',
    searchMarked: "Matches highlighted on page",
    searchLocPrefix: "Location",
    jumpBtn: 'Go to Location <i class="fas fa-arrow-down-right"></i>',
    secHome: "Home",
    secAbout: "About Me",
    secCoding: "Skills • Coding Skills",
    secEditing: "Skills • Editing Skills",
    secEdu: "Vocational Education",
    secProj: "Projects",
    secCert: "Certificates"
  }
};

const codingSkills = [
  {
    nama: "HTML",
    ket: { id: "Struktur & Semantik Web", en: "Web Structure & Semantics" },
    level: 2,
    icon: "fab fa-html5",
    color: "#e34f26"
  },
  {
    nama: "CSS",
    ket: { id: "Styling & Layout Responsif", en: "Styling & Responsive Layout" },
    level: 1,
    icon: "fab fa-css3-alt",
    color: "#1572b6"
  },
  {
    nama: "JavaScript",
    ket: { id: "DOM & Interaktivitas Web", en: "DOM & Web Interactivity" },
    level: 1,
    icon: "fab fa-js",
    color: "#f7df1e"
  },
  {
    nama: "Java",
    ket: { id: "Pemrograman Berorientasi Objek", en: "Object-Oriented Programming" },
    level: 1,
    icon: "fab fa-java",
    color: "#f89820"
  },
  {
    nama: "Python",
    ket: { id: "Logika, Otomatisasi & Dasar AI", en: "Logic, Automation & AI Basics" },
    level: 2,
    icon: "fab fa-python",
    color: "#3776ab"
  }
];

const editSkills = [
  {
    nama: "Logo Edit",
    ket: { id: "Desain Logo & Identitas Visual", en: "Logo Design & Visual Identity" },
    level: 1,
    icon: "fas fa-pen-nib",
    color: "#c084fc"
  },
  {
    nama: "Video Edit",
    ket: { id: "Editing Konten YouTube Oceload", en: "Oceload YouTube Content Editing" },
    level: 2,
    icon: "fas fa-film",
    color: "#fb7185"
  },
  {
    nama: "Animasi Edit",
    ket: { id: "Transisi & Motion Visual", en: "Transitions & Visual Motion" },
    level: 1,
    icon: "fas fa-wand-magic-sparkles",
    color: "#38bdf8"
  }
];

const proyek = [
  {
    kategori: { id: "Web Development", en: "Web Development" },
    judul: { id: "Website Portfolio", en: "Portfolio Website" },
    singkat: {
      id: "Belajar membuat Website Portfolio sejak dini",
      en: "Learning to build a Portfolio Website early on"
    },
    detail: {
      id: "Website portofolio pribadi yang dibuat untuk memperkenalkan diri, menampilkan keterampilan, serta mendokumentasikan berbagai proyek yang telah dikerjakan. Proyek ini bertujuan untuk mengembangkan kemampuan dalam HTML, CSS, dan JavaScript sekaligus membangun personal branding di dunia digital.",
      en: "A personal portfolio website built to introduce myself, showcase skills, and document completed projects. It aims to develop HTML, CSS, and JavaScript skills while building personal branding online."
    },
    gambar: "Images/Portfolio.jpg",
    tags: ["HTML", "CSS", "JavaScript"],
    demoUrl: ""
  },
  {
    kategori: { id: "Proyek Lingkungan", en: "Environmental Project" },
    judul: { id: "Penanaman Kangkung", en: "Water Spinach Planting" },
    singkat: {
      id: "Menanam kangkung pada tong sampah",
      en: "Growing water spinach in a trash bin planter"
    },
    detail: {
      id: "Kegiatan penanaman kangkung menggunakan tong sampah sebagai media tanam alternatif. Proyek ini bertujuan untuk mempelajari cara menanam dan merawat tanaman, mengamati proses pertumbuhannya, serta meningkatkan kreativitas dalam memanfaatkan barang bekas menjadi sesuatu yang bermanfaat.",
      en: "Growing water spinach using a trash bin as an alternative planter. This project teaches planting and plant care, growth observation, and turning reused items into useful planters."
    },
    gambar: "Images/Kangkung.png",
    tags: {
      id: ["Budidaya", "Daur Ulang Media Tanam"],
      en: ["Cultivation", "Upcycled Planter"]
    },
    demoUrl: ""
  },
  {
    kategori: { id: "Proyek Budidaya", en: "Cultivation Project" },
    judul: { id: "Penanaman Cabai", en: "Chili Planting" },
    singkat: {
      id: "Menanam cabai pada 10 Polybag",
      en: "Growing chili plants in 10 polybags"
    },
    detail: {
      id: "Kegiatan budidaya tanaman cabai menggunakan 10 polybag sebagai media tanam. Proyek ini meliputi persiapan media tanam, penanaman bibit, penyiraman, dan perawatan tanaman. Melalui kegiatan ini, saya belajar tentang proses budidaya tanaman, kedisiplinan, serta pemanfaatan lahan secara efektif.",
      en: "Cultivating chili plants in 10 polybags, covering soil media prep, seedling planting, watering, and daily care. It builds discipline, farming basics, and effective space use."
    },
    gambar: "Images/Cabai.png",
    tags: {
      id: ["Pertanian", "10 Polybag"],
      en: ["Agriculture", "10 Polybags"]
    },
    demoUrl: ""
  },
  {
    kategori: { id: "Artificial Intelligence", en: "Artificial Intelligence" },
    judul: { id: "Belajar Dicoding", en: "Learning on Dicoding" },
    singkat: {
      id: "Mempelajari AI lebih mendalam lewat Dicoding",
      en: "Diving deeper into AI through Dicoding"
    },
    detail: {
      id: "Kegiatan pembelajaran melalui platform Dicoding untuk memperdalam pengetahuan di bidang teknologi, khususnya Artificial Intelligence (AI). Pembelajaran ini bertujuan untuk memahami konsep dasar kecerdasan buatan, mengenal penerapannya dalam kehidupan sehari-hari, serta mengembangkan keterampilan digital secara mandiri.",
      en: "Self-paced learning on Dicoding to deepen technology knowledge, especially Artificial Intelligence (AI), covering core AI concepts, real-world use cases, and independent digital skills."
    },
    gambar: "Images/Dicoding.jpg",
    tags: ["Dicoding", "Artificial Intelligence"],
    demoUrl: ""
  },
  {
    kategori: { id: "Game Web Interaktif", en: "Interactive Web Game" },
    judul: { id: "Website Gunting Batu Kertas", en: "Rock Paper Scissors Website" },
    singkat: {
      id: "Belajar membuat Website game gunting batu kertas sendiri",
      en: "Building a custom Rock Paper Scissors web game"
    },
    detail: {
      id: "Proyek pembuatan permainan Gunting, Batu, Kertas berbasis website yang memungkinkan pengguna bermain melawan komputer. Proyek ini dibuat untuk mempelajari HTML, CSS, dan JavaScript, sekaligus melatih logika pemrograman, penggunaan percabangan, serta pembuatan fitur interaktif dalam sebuah website.",
      en: "A browser-based Rock, Paper, Scissors game against the computer built with HTML, CSS, and JavaScript to practice programming logic, conditional statements, and interactive UI."
    },
    gambar: "Images/RPS.png",
    tags: {
      id: ["HTML", "CSS", "JavaScript Game"],
      en: ["HTML", "CSS", "JavaScript Game"]
    },
    demoUrl: "https://oceload.github.io/Ekstra-AI---Krisna/",
    demoLabel: { id: "Mainkan Demo Game", en: "Play Game Demo" }
  },
  {
    kategori: { id: "Web AI Interaktif", en: "Interactive AI Web" },
    judul: { id: "Website AI Expression", en: "AI Expression Website" },
    singkat: {
      id: "Belajar membuat Website AI Expression",
      en: "Building an AI Expression web application"
    },
    detail: {
      id: "Proyek pengembangan website berbasis kecerdasan buatan yang bertujuan untuk mempelajari penerapan teknologi AI dalam aplikasi web interaktif. Proyek ini menjadi sarana untuk memahami cara kerja model AI, mengintegrasikan teknologi machine learning, serta mengembangkan kemampuan pemrograman dan pemecahan masalah.",
      en: "An AI-powered web project exploring how artificial intelligence works in interactive web apps, machine learning integration, coding, and problem solving."
    },
    gambar: "Images/Expression.png",
    tags: ["Artificial Intelligence", "Machine Learning", "Web App"],
    demoUrl: "https://oceload.github.io/AI-Expresion-Oceload-/",
    demoLabel: { id: "Coba Demo AI Expression", en: "Try AI Expression Demo" }
  }
];

const sertifikat = [
  {
    penerbit: "Dicoding",
    tahun: "2026",
    judul: { id: "Belajar dasar AI", en: "AI Fundamentals" },
    singkat: { id: "Diterbitkan Dicoding, Tahun 2026", en: "Issued by Dicoding, 2026" },
    detail: {
      id: "Sertifikat yang diperoleh setelah mengikuti pembelajaran dasar Artificial Intelligence (AI) melalui Dicoding pada tahun 2026. Pembelajaran ini memberikan pemahaman mengenai konsep dasar kecerdasan buatan, cara kerjanya, serta penerapannya dalam berbagai bidang kehidupan dan perkembangan teknologi modern.",
      en: "Certificate earned after completing foundational Artificial Intelligence (AI) learning on Dicoding in 2026, covering core AI concepts, how AI works, and modern real-world applications."
    },
    gambar: "Images/Sertifikat1.png",
    tags: { id: ["Dicoding", "2026", "Dasar AI"], en: ["Dicoding", "2026", "AI Basics"] }
  },
  {
    penerbit: "Dicoding",
    tahun: "2026",
    judul: { id: "Introduction to Financial Literacy", en: "Introduction to Financial Literacy" },
    singkat: { id: "Diterbitkan Dicoding, Tahun 2026", en: "Issued by Dicoding, 2026" },
    detail: {
      id: "Sertifikat yang diperoleh setelah mengikuti pembelajaran mengenai literasi keuangan pada tahun 2026. Materi ini membantu meningkatkan pemahaman tentang pengelolaan keuangan, penyusunan anggaran, kebiasaan menabung, serta pentingnya mengambil keputusan keuangan secara bijak dan bertanggung jawab.",
      en: "Certificate earned after completing financial literacy coursework in 2026, covering money management, budgeting, saving habits, and responsible financial decisions."
    },
    gambar: "Images/Sertifikat2.png",
    tags: ["Dicoding", "2026", "Financial Literacy"]
  },
  {
    penerbit: "Dicoding",
    tahun: "2026",
    judul: { id: "Memulai Pemrograman dengan Python", en: "Getting Started with Python Programming" },
    singkat: { id: "Diterbitkan Dicoding, Tahun 2026", en: "Issued by Dicoding, 2026" },
    detail: {
      id: "Sertifikat yang diperoleh setelah mempelajari dasar-dasar pemrograman menggunakan bahasa Python melalui Dicoding pada tahun 2026. Pembelajaran ini mencakup pengenalan sintaks, variabel, tipe data, operator, percabangan, dan perulangan sebagai fondasi untuk mengembangkan kemampuan pemrograman.",
      en: "Certificate earned after learning Python programming fundamentals on Dicoding in 2026, covering syntax, variables, data types, operators, conditionals, and loops."
    },
    gambar: "Images/Sertifikat3.png",
    tags: ["Dicoding", "2026", "Python"]
  },
  {
    penerbit: "SMPN 29 Gresik",
    tahun: "2026",
    judul: { id: "Prestasi Akademik", en: "Academic Achievement" },
    singkat: { id: "Diterbitkan SMPN 29 Gresik, Tahun 2026", en: "Issued by SMPN 29 Gresik, 2026" },
    detail: {
      id: "Sertifikat penghargaan yang berkaitan dengan pencapaian di bidang akademik. Sertifikat ini menjadi bentuk apresiasi atas usaha dan pencapaian dalam kegiatan pendidikan, sekaligus motivasi untuk terus meningkatkan prestasi, mengembangkan potensi diri, dan mempertahankan semangat belajar.",
      en: "Award certificate recognizing academic achievement, serving as appreciation for learning effort and motivation to keep improving performance and curiosity."
    },
    gambar: "Images/Akademis.jpg",
    tags: { id: ["SMPN 29 Gresik", "2026", "Akademik"], en: ["SMPN 29 Gresik", "2026", "Academic"] }
  },
  {
    penerbit: "SMPN 29 Gresik",
    tahun: "2026",
    judul: { id: "Tes Kemampuan Akademik", en: "Academic Ability Test" },
    singkat: { id: "Diterbitkan SMPN 29 Gresik, Tahun 2026", en: "Issued by SMPN 29 Gresik, 2026" },
    detail: {
      id: "Sertifikat yang berkaitan dengan pelaksanaan Tes Kemampuan Akademik (TKA). Sertifikat ini menjadi dokumentasi pengalaman akademik dan dapat digunakan sebagai bukti keikutsertaan atau hasil tes sesuai dengan keterangan pada dokumen asli. Pengalaman ini juga menjadi motivasi untuk terus mengembangkan kemampuan berpikir kritis dan pemahaman akademik.",
      en: "Certificate documenting participation in the Academic Ability Test (TKA) at SMPN 29 Gresik, encouraging critical thinking and strong academic foundations."
    },
    gambar: "Images/TKA.jpg",
    tags: ["SMPN 29 Gresik", "2026", "TKA"]
  },
  {
    penerbit: "Sololearn",
    tahun: "2026",
    judul: { id: "Introduction to HTML", en: "Introduction to HTML" },
    singkat: {
      id: "Diterbitkan Sololearn, 25 November 2026",
      en: "Issued by Sololearn, November 25, 2026"
    },
    detail: {
      id: "Sertifikat kelulusan kursus Introduction to HTML dari Sololearn yang diterbitkan pada 25 November 2026 (ID Sertifikat: CC-DFWENLLK). Membuktikan pemahaman teoretis dan praktis mengenai struktur dasar dokumen HTML, elemen semantik, form, dan penyusunan kerangka halaman web.",
      en: "Sololearn Introduction to HTML course completion certificate issued November 25, 2026 (Certificate ID: CC-DFWENLLK), covering HTML document structure, semantic elements, forms, and layout."
    },
    gambar: "Images/HTML.jpg",
    tags: ["Sololearn", "25 Nov 2026", "ID: CC-DFWENLLK", "HTML"]
  },
  {
    penerbit: "Sololearn",
    tahun: "2026",
    judul: { id: "Introduction to CSS", en: "Introduction to CSS" },
    singkat: {
      id: "Diterbitkan Sololearn, 30 November 2026",
      en: "Issued by Sololearn, November 30, 2026"
    },
    detail: {
      id: "Sertifikat kelulusan kursus Introduction to CSS dari Sololearn yang diterbitkan pada 30 November 2026 (ID Sertifikat: CC-JBUFIYLC). Membuktikan pemahaman teoretis dan praktis dalam mengatur tampilan visual, warna, tipografi, box model, serta tata letak halaman web menggunakan CSS.",
      en: "Sololearn Introduction to CSS course completion certificate issued November 30, 2026 (Certificate ID: CC-JBUFIYLC), covering visual styling, colors, typography, box model, and layouts."
    },
    gambar: "Images/CSS.jpg",
    tags: ["Sololearn", "30 Nov 2026", "ID: CC-JBUFIYLC", "CSS"]
  }
];

function pickLang(val, lang) {
  if (val && typeof val === "object" && !Array.isArray(val)) {
    return val[lang] ?? val.id ?? "";
  }
  return val ?? "";
}

function pickArray(val, lang) {
  if (Array.isArray(val)) return val;
  if (val && typeof val === "object") return val[lang] ?? val.id ?? [];
  return [];
}

/* ==========================================================
   UI, DARK/LIGHT MODE, BIN/BING SWITCHER & SEARCH
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
  let currentLang = localStorage.getItem("portfolioLang") === "en" ? "en" : "id";
  let searchIndex = [];

  const btnBin = document.getElementById("btnBin");
  const btnBing = document.getElementById("btnBing");
  const readMoreBtn = document.getElementById("readMoreBtn");
  const aboutMore = document.getElementById("aboutMore");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const searchInput = document.getElementById("portfolioSearchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const searchResultsPanel = document.getElementById("searchResultsPanel");

  // 1. DARK MODE & LIGHT MODE TOGGLE
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const savedTheme = localStorage.getItem("portfolioTheme");

  function applyTheme(mode) {
    if (mode === "light") {
      document.body.classList.add("light-mode");
      if (themeIcon) themeIcon.className = "fas fa-moon";
    } else {
      document.body.classList.remove("light-mode");
      if (themeIcon) themeIcon.className = "fas fa-sun";
    }
    localStorage.setItem("portfolioTheme", mode);
  }

  applyTheme(savedTheme === "light" ? "light" : "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isLight = document.body.classList.contains("light-mode");
      applyTheme(isLight ? "dark" : "light");
    });
  }

  // 2. RENDER SKILL, PROYEK & SERTIFIKAT
  const levelWidth = [0, 35, 68, 95];

  function renderSkillCards(list, targetId) {
    const container = document.getElementById(targetId);
    if (!container) return;
    const labels = uiTranslations[currentLang].levelLabel;
    const isCategoryVisible = container.closest(".skill-category")?.classList.contains("visible");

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
              <span>${pickLang(s.ket, currentLang)}</span>
            </div>
          </div>
          <span class="skill-level-badge">${labels[s.level] || labels[1]}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" data-width="${levelWidth[s.level] || 35}%" style="${
            isCategoryVisible ? `width: ${levelWidth[s.level] || 35}%;` : ""
          }"></div>
        </div>
      </div>`
      )
      .join("");
  }

  function renderDynamicContent() {
    const t = uiTranslations[currentLang];

    renderSkillCards(codingSkills, "codingSkillsGrid");
    renderSkillCards(editSkills, "editingSkillsGrid");

    const projectsGrid = document.getElementById("projectsGrid");
    if (projectsGrid) {
      projectsGrid.innerHTML = proyek
        .map((p, i) => {
          const judul = pickLang(p.judul, currentLang);
          const kategori = pickLang(p.kategori, currentLang);
          const singkat = pickLang(p.singkat, currentLang);
          const demoLabel = pickLang(p.demoLabel, currentLang) || t.tryDemoCard;
          return `
        <article class="project-card reveal visible searchable-target" id="proyek-item-${i}" data-type="proyek" data-index="${i}">
          <div class="project-thumb">
            <img src="${p.gambar}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';" alt="${judul}" />
            ${p.demoUrl ? `<span class="live-demo-pill"><i class="fas fa-circle" style="font-size:7px;"></i> Live Demo</span>` : ""}
            <div class="project-overlay">
              <span>${t.viewDetail}</span>
            </div>
          </div>
          <div class="project-body">
            <span class="project-cat">${kategori}</span>
            <h3>${judul}</h3>
            <p>${singkat}</p>
            <div class="project-footer-link">
              <span>${t.readMoreCard}</span>
              ${
                p.demoUrl
                  ? `<a href="${p.demoUrl}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${demoLabel}</a>`
                  : ""
              }
            </div>
          </div>
        </article>`;
        })
        .join("");
    }

    const certificatesGrid = document.getElementById("certificatesGrid");
    if (certificatesGrid) {
      certificatesGrid.innerHTML = sertifikat
        .map((s, i) => {
          const judul = pickLang(s.judul, currentLang);
          return `
        <article class="cert-card reveal visible searchable-target" id="sertifikat-item-${i}" data-type="sertifikat" data-index="${i}">
          <div class="cert-thumb">
            <img src="${s.gambar}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';" alt="${judul}" />
            <span class="cert-year">${s.tahun}</span>
          </div>
          <div class="cert-body">
            <span class="cert-issuer">${s.penerbit}</span>
            <h3>${judul}</h3>
          </div>
        </article>`;
        })
        .join("");
    }
  }

  function applyStaticTranslations() {
    const t = uiTranslations[currentLang];
    document.documentElement.lang = currentLang === "en" ? "en" : "id";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key] !== undefined) el.textContent = t[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (t[key] !== undefined) el.innerHTML = t[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (t[key] !== undefined) el.setAttribute("placeholder", t[key]);
    });

    if (readMoreBtn && aboutMore) {
      const isOpen = aboutMore.classList.contains("open");
      readMoreBtn.innerHTML = isOpen
        ? `<span>${t.hideMore}</span> <i class="fas fa-chevron-up"></i>`
        : `<span>${t.readMore}</span> <i class="fas fa-chevron-down"></i>`;
    }

    if (copyEmailBtn) {
      copyEmailBtn.innerHTML = t.copyEmailBtn;
    }

    if (btnBin) btnBin.classList.toggle("active", currentLang === "id");
    if (btnBing) btnBing.classList.toggle("active", currentLang === "en");
  }

  // 3. MODAL POP-UP
  const modal = document.getElementById("detailModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalImg = document.getElementById("modalImg");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalMeta = document.getElementById("modalMeta");
  const modalActions = document.getElementById("modalActions");

  function openModal(type, index) {
    const idx = Number(index);
    const item = type === "proyek" ? proyek[idx] : sertifikat[idx];
    const t = uiTranslations[currentLang];
    if (!item || !modal) return;

    const judul = pickLang(item.judul, currentLang);
    const detail = pickLang(item.detail, currentLang);
    const tags = pickArray(item.tags, currentLang);

    modalImg.onerror = () => {
      modalImg.onerror = null;
      modalImg.src = FALLBACK_IMG;
    };
    modalImg.src = item.gambar || FALLBACK_IMG;
    modalImg.alt = judul;

    modalBadge.textContent =
      type === "proyek" ? pickLang(item.kategori, currentLang) : `${item.penerbit} • ${item.tahun}`;
    modalTitle.textContent = judul;
    modalDesc.textContent = detail;
    modalMeta.innerHTML = tags.map((tag) => `<span class="meta-tag">${tag}</span>`).join("");

    if (item.demoUrl) {
      const btnLabel = pickLang(item.demoLabel, currentLang) || t.defaultDemoLabel;
      modalActions.innerHTML = `
        <a href="${item.demoUrl}" target="_blank" rel="noopener" class="btn btn-primary">
          <i class="fas fa-play"></i> ${btnLabel}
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

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // 4. SEARCHING INFORMASI & PENUNJUK LOKASI
  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function highlightText(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${escapeRegExp(query)})`, "gi");
    return text.replace(regex, `<mark class="search-mark">$1</mark>`);
  }

  function clearPageMarks() {
    document.querySelectorAll("mark.search-mark").forEach((mark) => {
      const parent = mark.parentNode;
      if (!parent) return;
      parent.replaceChild(document.createTextNode(mark.textContent), mark);
      parent.normalize();
    });
    document.querySelectorAll("span[data-search-wrap]").forEach((wrap) => {
      const parent = wrap.parentNode;
      if (!parent) return;
      while (wrap.firstChild) parent.insertBefore(wrap.firstChild, wrap);
      parent.removeChild(wrap);
      parent.normalize();
    });
  }

  function markMatchesOnPage(query) {
    clearPageMarks();
    if (!query || query.length < 2) return;
    const regex = new RegExp(`(${escapeRegExp(query)})`, "gi");
    const targets = document.querySelectorAll(
      "section .searchable-target h3, section .searchable-target h4, section .searchable-target p, section .searchable-target span"
    );

    targets.forEach((el) => {
      if (el.closest("#searchResultsPanel") || el.closest("#detailModal") || el.closest(".navbar")) return;
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const textNodes = [];
      let node;
      while ((node = walker.nextNode())) {
        if (node.nodeValue && regex.test(node.nodeValue)) {
          textNodes.push(node);
        }
      }
      textNodes.forEach((tNode) => {
        const span = document.createElement("span");
        span.setAttribute("data-search-wrap", "1");
        span.innerHTML = tNode.nodeValue.replace(regex, `<mark class="search-mark">$1</mark>`);
        tNode.parentNode.replaceChild(span, tNode);
      });
    });
  }

  function buildSearchIndex() {
    const t = uiTranslations[currentLang];
    const entries = [
      {
        sectionLabel: t.secHome,
        title: "Krisna Raka Pratama",
        text: `${t.heroSubtitle} — SMK Krian 1 Sidoarjo, ${t.heroFloatingBadge.replace(/<[^>]+>/g, "")}`,
        targetSelector: "#beranda",
        modalType: null,
        modalIndex: null
      },
      {
        sectionLabel: t.secAbout,
        title: t.aboutTitle,
        text: `${t.aboutP1.replace(/<[^>]+>/g, "")} ${t.aboutP2.replace(/<[^>]+>/g, "")} ${t.hlHobbyDesc} ${t.locValue}`,
        targetSelector: "#tentang",
        modalType: null,
        modalIndex: null
      }
    ];

    codingSkills.forEach((s) => {
      const ket = pickLang(s.ket, currentLang);
      entries.push({
        sectionLabel: t.secCoding,
        title: `${s.nama} (${t.levelLabel[s.level] || t.levelLabel[1]})`,
        text: `${s.nama} — ${ket}`,
        targetSelector: "#kemampuan",
        modalType: null,
        modalIndex: null
      });
    });

    editSkills.forEach((s) => {
      const ket = pickLang(s.ket, currentLang);
      entries.push({
        sectionLabel: t.secEditing,
        title: `${s.nama} (${t.levelLabel[s.level] || t.levelLabel[1]})`,
        text: `${s.nama} — ${ket}`,
        targetSelector: "#kemampuan",
        modalType: null,
        modalIndex: null
      });
    });

    entries.push({
      sectionLabel: t.secEdu,
      title: "SMK Krian 1 Sidoarjo",
      text: `${t.mat1Title}, ${t.mat2Title}, ${t.mat3Title}, ${t.mat4Title}`,
      targetSelector: "#pendidikan",
      modalType: null,
      modalIndex: null
    });

    proyek.forEach((p, idx) => {
      const judul = pickLang(p.judul, currentLang);
      const kategori = pickLang(p.kategori, currentLang);
      const singkat = pickLang(p.singkat, currentLang);
      const detail = pickLang(p.detail, currentLang);
      const tags = pickArray(p.tags, currentLang);
      entries.push({
        sectionLabel: t.secProj,
        title: judul,
        text: `${kategori} — ${singkat}. ${detail} (${tags.join(", ")})`,
        targetSelector: `#proyek-item-${idx}`,
        modalType: "proyek",
        modalIndex: idx
      });
    });

    sertifikat.forEach((s, idx) => {
      const judul = pickLang(s.judul, currentLang);
      const singkat = pickLang(s.singkat, currentLang);
      const detail = pickLang(s.detail, currentLang);
      const tags = pickArray(s.tags, currentLang);
      entries.push({
        sectionLabel: t.secCert,
        title: judul,
        text: `${s.penerbit} (${s.tahun}) — ${singkat}. ${detail} (${tags.join(", ")})`,
        targetSelector: `#sertifikat-item-${idx}`,
        modalType: "sertifikat",
        modalIndex: idx
      });
    });

    return entries;
  }

  function runSearch(rawQuery) {
    const query = rawQuery.trim();
    const t = uiTranslations[currentLang];
    if (!searchResultsPanel) return;
    if (clearSearchBtn) clearSearchBtn.classList.toggle("visible", query.length > 0);
    markMatchesOnPage(query);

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
          ${t.searchEmpty.replace("{q}", query)}
        </div>
      `;
      return;
    }

    searchResultsPanel.innerHTML = `
      <div class="search-summary">
        <span>${t.searchFound.replace("{n}", String(matches.length)).replace("{q}", query)}</span>
        <span>${t.searchMarked}</span>
      </div>
      <div class="search-list">
        ${matches
          .map(
            (m, i) => `
          <div class="search-result-item">
            <div>
              <span class="result-location-tag"><i class="fas fa-location-dot"></i> ${t.searchLocPrefix}: ${highlightText(m.sectionLabel, query)}</span>
              <div class="result-title">${highlightText(m.title, query)}</div>
              <div class="result-snippet">${highlightText(m.text, query)}</div>
            </div>
            <button type="button" class="jump-btn" data-jump-idx="${i}">
              ${t.jumpBtn}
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
        if (targetItem.modalType !== null) {
          setTimeout(() => openModal(targetItem.modalType, targetItem.modalIndex), 450);
        }
      });
    });
  }

  function setLanguage(lang) {
    currentLang = lang === "en" ? "en" : "id";
    localStorage.setItem("portfolioLang", currentLang);
    applyStaticTranslations();
    renderDynamicContent();
    searchIndex = buildSearchIndex();
    if (searchInput && searchInput.value.trim()) {
      runSearch(searchInput.value);
    }
  }

  if (btnBin) btnBin.addEventListener("click", () => setLanguage("id"));
  if (btnBing) btnBing.addEventListener("click", () => setLanguage("en"));

  if (searchInput) {
    searchInput.addEventListener("input", (e) => runSearch(e.target.value));
  }
  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      runSearch("");
      searchInput.focus();
    });
  }

  // 5. READ MORE, HAMBURGER, SCROLL REVEAL, SCROLL SPY & CONTACT
  if (readMoreBtn && aboutMore) {
    readMoreBtn.addEventListener("click", () => {
      const t = uiTranslations[currentLang];
      const isOpen = aboutMore.classList.toggle("open");
      readMoreBtn.innerHTML = isOpen
        ? `<span>${t.hideMore}</span> <i class="fas fa-chevron-up"></i>`
        : `<span>${t.readMore}</span> <i class="fas fa-chevron-down"></i>`;
    });
  }

  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => navMenu.classList.toggle("open"));
  }
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu) navMenu.classList.remove("open");
    });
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

  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((lnk) => {
          lnk.classList.toggle("active", lnk.getAttribute("href") === `#${id}`);
        });
      }
    });
  });

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      const t = uiTranslations[currentLang];
      navigator.clipboard.writeText(EMAIL_TUJUAN).then(() => {
        copyEmailBtn.innerHTML = t.copiedEmailBtn;
        setTimeout(() => {
          copyEmailBtn.innerHTML = t.copyEmailBtn;
        }, 2000);
      });
    });
  }

  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const t = uiTranslations[currentLang];
      const f = new FormData(e.target);
      const subjek = f.get("subjek") || f.get("nama");
      const isi = `${f.get("nama")} (${f.get("email")})\n\n${f.get("pesan")}`;
      location.href = `mailto:${EMAIL_TUJUAN}?subject=${encodeURIComponent(subjek)}&body=${encodeURIComponent(isi)}`;
      if (formFeedback) formFeedback.textContent = t.formOpeningMail;
    });
  }

  // Inisialisasi awal
  setLanguage(currentLang);
});