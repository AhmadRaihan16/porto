// Data profil, teknologi, proyek, perjalanan belajar, dan kontak.
// Field yang dikosongkan ('') akan otomatis disembunyikan dari halaman pengunjung.

export const profile = {
  name: 'Ahmad Raihan Arifianza',
  shortName: 'Raihan',
  brandMark: ['AR', 'AZ'],
  // Opsional: isi jika ingin menampilkan kampus/angkatan, misal: 'Mahasiswa Sistem Informasi, 2024'
  majorYear: '',
  // Kosongkan ('') untuk menampilkan emblem monogram AR/AZ di pusat orbit.
  photoUrl: '',
  // Opsional: isi path file CV di folder public/ (misal '/cv.pdf') agar tombol Download CV tampil otomatis.
  cvUrl: '/CV-Ahmad-Raihan-Arifianza.pdf',

  heroStatus: [
    'INFORMATION SYSTEMS',
    'WEB & ANDROID DEVELOPMENT',
    'BUILDING THROUGH PRACTICE',
  ],

  marqueeItems: [
    { text: 'INFORMATION SYSTEMS', style: 'sans' },
    { text: 'ASPIRING SOFTWARE DEVELOPER', style: 'serif' },
    { text: 'WEB DEVELOPMENT', style: 'sans' },
    { text: 'ANDROID DEVELOPMENT', style: 'serif' },
    { text: 'TECHNOLOGY ENTHUSIAST', style: 'sans' },
  ],

  // Tepat 8 node orbit di sekitar foto profil pada Hero.
  orbitStack: [
    { label: 'WEB', position: 'n' },
    { label: 'React', position: 'ne' },
    { label: 'ANDROID', position: 'e' },
    { label: 'Vite', position: 'se' },
    { label: 'Laravel', position: 's' },
    { label: 'PHP', position: 'sw' },
    { label: 'JavaScript', position: 'w' },
    { label: 'TypeScript', position: 'nw' },
  ],

  // Kapsul ringkas di bawah orbit Hero.
  techCapsule: {
    label: 'MY TECH STACK',
    items: ['JavaScript', 'TypeScript', 'React', 'Vite', 'PHP', 'Laravel'],
  },

  intro:
    'Saya merupakan mahasiswa Sistem Informasi yang tertarik pada pengembangan aplikasi web dan Android. Saya senang membangun solusi digital melalui proyek nyata, mengeksplorasi teknologi, dan mengembangkan kemampuan di bidang pengembangan perangkat lunak.',

  about: {
    eyebrow: 'ABOUT ME / MY STORY',
    quote:
      'Saya percaya bahwa setiap proyek adalah kesempatan untuk belajar, bereksperimen, dan menciptakan sesuatu yang bermanfaat.',
    chapters: [
      {
        number: '01',
        label: 'WHO I AM',
        title: 'Where It Begins',
        description:
          'Saya merupakan mahasiswa Sistem Informasi di Telkom University yang memiliki ketertarikan pada dunia teknologi dan pengembangan solusi digital.',
      },
      {
        number: '02',
        label: 'WHAT DRIVES ME',
        title: 'Curiosity Meets Technology',
        description:
          'Saya tertarik pada Web Development, Android Development, dan System Design. Saya senang mengeksplorasi teknologi baru dan menerapkannya melalui proyek nyata.',
      },
      {
        number: '03',
        label: "WHERE I'M GOING",
        title: "Building What's Next",
        description:
          'Saya ingin terus mengembangkan kemampuan, memperluas pengalaman melalui berbagai proyek, dan membangun solusi digital yang dapat memberikan manfaat.',
      },
    ],
  },

  education: {
    label: 'EDUCATION',
    period: '2024 – PRESENT',
    institution: 'Telkom University',
    faculty: 'Fakultas Rekayasa Industri (FRI)',
    degree: 'Bachelor of Information Systems',
    program: 'S1 Sistem Informasi',
    gpa: '3.66 / 4.00',
    coursework: [
      'Algorithms and Programming',
      'Database Systems',
      'Computer Networks',
      'Operating Systems',
      'Web Application Development',
      'Data Mining',
      'Information Systems Project Management',
      'Business Process Modeling',
    ],
  },

  // Teknologi yang paling sering digunakan (diberi aksen gold halus di bagian Teknologi & Eksplorasi).
  coreTech: ['JavaScript', 'TypeScript', 'React.js', 'PHP', 'Laravel', 'Node.js', 'Vite'],

  // Empat kategori teknologi pada bagian Teknologi & Eksplorasi (tanpa duplikasi).
  techCategories: [
    {
      title: 'Programming Languages',
      tagline: 'CORE SYNTAX & LOGIC',
      items: ['JavaScript', 'TypeScript', 'PHP', 'Python', 'Java', 'C#'],
    },
    {
      title: 'Frontend Development',
      tagline: 'INTERFACE & WEB LAYER',
      items: ['React.js', 'Next.js', 'HTML', 'CSS', 'Vite'],
    },
    {
      title: 'Backend & Mobile Development',
      tagline: 'SERVER, API & ANDROID',
      items: ['Node.js', 'Express.js', 'NestJS', 'Laravel', 'Capacitor'],
    },
    {
      title: 'Tools & Database',
      tagline: 'WORKFLOW & DATA STORE',
      items: ['Git', 'GitHub', 'Docker', 'MySQL', 'PostgreSQL', 'MariaDB', 'Redis'],
    },
  ],

  // Daftar proyek nyata. Tambahkan screenshot asli ke public/projects/ lalu isi screenshotUrl.
  projects: [
    {
      number: '01',
      featured: true,
      visualType: 'showcase',
      stageTone: 'berithung',
      visualBadge: 'VISUAL CONCEPT',
      category: 'PERSONAL PROJECT',
      title: 'Berithung',
      description:
        'Berithung is a personal finance application designed to help users manage budgets, track expenses, and organize savings with offline support.',
      highlightsLabel: 'Fitur utama',
      highlights: [
        'Budget Management',
        'Expense Tracking',
        'Celengan',
        'Emergency Savings',
        'Wishlist',
        'Cooling Period',
        'Backup & Restore',
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'PWA', 'Capacitor 6', 'LocalStorage'],
      // Visual promosi konseptual; screenshot asli aplikasi tetap tersimpan di /projects/berithung.png
      screenshotUrl: '/projects/berithung-showcase.png',
      screenshotAlt:
        'Visual concept product showcase aplikasi personal finance Berithung menampilkan halaman Beranda, pratinjau Celengan, dan pratinjau Budget',
      demoUrl: '',
      repoUrl: 'https://github.com/AhmadRaihan16/Berithung',
    },
    {
      number: '02',
      featured: false,
      visualType: 'showcase',
      stageTone: 'ev',
      category: 'ACADEMIC PROJECT',
      title: 'MobilitiQ',
      description:
        'MobilitiQ is a digital platform that helps users evaluate the transition from conventional fuel vehicles to electric vehicles through cost calculations, home charging planning, and EV infrastructure information.',
      highlightsLabel: 'Fokus fitur',
      highlights: [
        'EV Cost Calculator',
        'Home Charging Planner',
        'Informasi SPKLU',
        'Informasi SPBKLU',
        'Estimasi biaya transisi kendaraan listrik',
      ],
      tech: [],
      screenshotUrl: '/projects/mobilitiq-showcase.png',
      screenshotAlt:
        'Product showcase platform MobilitiQ menampilkan kalkulator biaya EV, perbandingan biaya BBM dan listrik, serta peta fasilitas SPKLU dan SPBKLU',
      demoUrl: 'https://mobilitiq-web.vercel.app/',
      repoUrl: '',
    },
    {
      number: '03',
      featured: false,
      visualType: 'showcase',
      stageTone: 'mpv',
      visualBadge: 'CONCEPTUAL SHOWCASE',
      category: 'SOFTWARE CUSTOMIZATION',
      title: 'Custom MPV',
      description:
        'A customized MPV media player configuration focused on enhancing the viewing experience through additional video filters, shaders, and Indonesian subtitle translation.',
      highlightsLabel: 'Fitur utama',
      highlights: [
        'Custom video filters',
        'Additional shader configurations',
        'Subtitle translation to Bahasa Indonesia',
        'Customized playback settings',
      ],
      tech: [],
      screenshotUrl: '/projects/mpv-showcase.png',
      screenshotAlt:
        'Conceptual showcase Custom MPV Media Player menampilkan video filter aktif, GLSL shader, subtitle Bahasa Indonesia, dan kontrol pemutaran',
      demoUrl: '',
      repoUrl: 'https://github.com/AhmadRaihan16/MPV-lebih_ringan',
    },
    {
      number: '04',
      featured: false,
      visualType: 'showcase',
      stageTone: 'berithung',
      visualBadge: 'CONCEPTUAL SHOWCASE',
      category: 'ACADEMIC PROJECT',
      title: 'RENTALIA',
      description:
        'A web-based car rental management platform designed to simplify vehicle rental operations, including vehicle management, customer bookings, and payment verification.',
      highlightsLabel: 'Fitur utama',
      highlights: [
        'Katalog & Manajemen Armada',
        'Pemesanan Kendaraan & Riwayat Transaksi',
        'Verifikasi Pembayaran QRIS',
        'Dashboard Admin & Laporan Transaksi',
      ],
      tech: ['Laravel', 'PHP', 'Livewire', 'MySQL', 'Tailwind CSS', 'Vite'],
      screenshotUrl: '/projects/rentalia-showcase.png',
      screenshotAlt:
        'Conceptual showcase platform web RENTALIA menampilkan katalog armada SUV, kartu pemesanan, dan ringkasan manajemen armada dengan verifikasi QRIS',
      demoUrl: '',
      repoUrl: 'https://github.com/AhmadRaihan16/Rentalia_CC',
    },
  ],

  // Perjalanan belajar nyata. Gunakan status: 'COMPLETED', 'EXPLORING', atau 'CURRENTLY LEARNING'.
  journey: [
    {
      title: 'FIRST STEPS IN PROGRAMMING',
      status: 'COMPLETED',
      detail:
        'Mulai mempelajari dasar pemrograman, Java, Object-Oriented Programming, logika pemrograman, dan struktur program.',
      topics: ['Java', 'OOP', 'Logika Pemrograman', 'Struktur Program'],
    },
    {
      title: 'UNDERSTANDING SYSTEMS',
      status: 'COMPLETED',
      detail:
        'Mempelajari database, SQL, ERD, BPMN, analisis proses bisnis, dan pemodelan sistem informasi.',
      topics: ['Database', 'SQL', 'ERD', 'BPMN', 'Pemodelan Sistem'],
    },
    {
      title: 'EXPLORING WEB DEVELOPMENT',
      status: 'COMPLETED',
      detail:
        'Mulai mengembangkan aplikasi web menggunakan HTML, CSS, JavaScript, PHP, Laravel, React, dan Vite.',
      topics: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel', 'React', 'Vite'],
    },
    {
      title: 'BUILDING REAL PROJECTS',
      status: 'COMPLETED',
      detail:
        'Mengembangkan Berithung, aplikasi pengelolaan keuangan pribadi dengan fitur anggaran, pencatatan pengeluaran, dan tabungan.',
      topics: ['Berithung', 'PWA', 'Capacitor 6', 'LocalStorage'],
    },
    {
      title: 'EXPLORING SYSTEM SOLUTIONS',
      status: 'COMPLETED',
      detail:
        'Mengembangkan MobilitiQ, platform yang membantu pengguna mengevaluasi transisi kendaraan konvensional menuju kendaraan listrik.',
      topics: ['MobilitiQ', 'EV Cost Calculator', 'Home Charging Planner'],
    },
    {
      title: 'EXPANDING TECHNICAL SKILLS',
      status: 'EXPLORING',
      detail:
        'Mengeksplorasi Data Science, data preprocessing, clustering, dan machine learning menggunakan proyek akademik.',
      topics: ['Data Science', 'Data Preprocessing', 'Clustering', 'Machine Learning'],
    },
    {
      title: 'IMPROVING MOBILITIQ',
      status: 'CURRENTLY IN PROGRESS',
      detail:
        'Melanjutkan pengembangan dan penyempurnaan MobilitiQ, platform yang membantu pengguna mengevaluasi transisi kendaraan konvensional menuju kendaraan listrik. Fokus pada perbaikan fitur, penyempurnaan antarmuka, evaluasi kalkulasi biaya, dan peningkatan pengalaman pengguna.',
      topics: ['React', 'JavaScript', 'API Integration', 'UI/UX', 'System Development'],
    },
  ],

  // Kontak profesional. Bagian Kontak hanya tampil jika minimal satu field terisi.
  contact: {
    email: 'raihanarifianza2006@gmail.com',
    github: 'https://github.com/AhmadRaihan16',
    linkedin: 'https://www.linkedin.com/in/ahmad-raihan-arifianza-873811325/',
    instagram: 'https://www.instagram.com/ahmadraihan16/',
  },
}

// ponytail: satu helper untuk memastikan field kosong atau placeholder [...] tidak dirender
export function hasRealValue(value) {
  if (typeof value !== 'string') return false
  const trimmed = value.trim()
  return trimmed.length > 0 && !/^\[.*\]$/.test(trimmed)
}

export function hasAnyContact(contact) {
  if (!contact) return false
  return (
    hasRealValue(contact.email) ||
    hasRealValue(contact.github) ||
    hasRealValue(contact.linkedin) ||
    hasRealValue(contact.instagram)
  )
}

export function getInitials(name) {
  if (!hasRealValue(name)) return 'SI'
  const parts = name.trim().split(/\s+/).slice(0, 2)
  return parts.map((word) => word[0].toUpperCase()).join('')
}
