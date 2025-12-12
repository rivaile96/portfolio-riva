// app/data.js

export const personalInfo = {
  name: "Riva Imanudin",
  role: "Fullstack Developer & Hardware Integration Specialist",
  summary: `Pengembang Software (Full Stack) dengan latar belakang kuat di bidang IT Support dan Integrasi Hardware. Berpengalaman membangun sistem operasional berbasis web (Laravel) yang terintegrasi dengan perangkat IoT (RFID/AutoID). Memiliki fokus pada pembuatan solusi yang efisien untuk kebutuhan bisnis, mulai dari manajemen aset hingga sistem administrasi terpusat.`,
  email: "rifaimanudin@gmail.com",
  phone: "6287801177413",
  linkedin: "https://www.linkedin.com/in/rivaimanudin/",
  github: "https://github.com/rivaile96",
  location: "Jakarta Selatan",
  cvFile: "/cv.pdf", 
  htbFile: "/transcript.pdf"
};

export const experience = [
  {
    date: "2024 - Sekarang",
    title: "Service & Warranty Coordinator",
    company: "PT. Wahana Datarindo Sempurna",
    points: [
      "Mengelola siklus hidup RMA (Return Merchandise Authorization) untuk unit Auto-ID.",
      "Melakukan validasi garansi resmi dan berkomunikasi langsung dengan vendor prinsipal.",
      "Menginput dan memonitor data tiket perbaikan ke dalam sistem ERP perusahaan.",
      "Menyiapkan dokumen administratif lengkap: Delivery Notes, Laporan Kerja, dan Billing.",
      "Berkoordinasi lintas divisi (Teknis, Sales, Finance) untuk memastikan SLA tercapai."
    ]
  },
  {
    date: "2024",
    title: "IT Support Specialist",
    company: "PT. Wahana Datarindo Sempurna",
    points: [
      "Mendiagnosa masalah hardware level mendalam (Scanner, Printer, RFID).",
      "Melakukan instalasi dan konfigurasi perangkat IT on-site di lokasi klien.",
      "Memberikan pelatihan teknis dan demonstrasi produk kepada klien."
    ]
  },
  {
    date: "2016 - 2018",
    title: "IT Helpdesk",
    company: "Dinas Koperasi",
    points: [
      "Mengkonfigurasi perangkat jaringan dan memastikan stabilitas konektivitas.",
      "Memberikan dukungan teknis harian hardware & software kepada staff.",
      "Melakukan maintenance rutin dan instalasi software pendukung."
    ]
  }
];

// --- UPDATE BAGIAN PROJECT INI ---
export const projects = [
  {
    title: "G-Track (Genesis Eco)",
    category: "IoT & Asset Tracking",
    tech: ["Laravel 12", "Reverb WebSocket", "Leaflet.js", "DomPDF"],
    description: "Sistem pemantauan aset real-time dengan telemetri via WebSocket dan geofencing.",
    detail: {
      problem: "Perusahaan kesulitan memantau lokasi aset bergerak secara real-time dan membutuhkan notifikasi instan saat aset keluar dari zona aman.",
      solution: "Membangun sistem tracking berbasis WebSocket untuk latensi rendah, digabungkan dengan peta interaktif Leaflet.js.",
      features: [
        "Live Telemetry: Update posisi aset di peta tanpa refresh (Realtime).",
        "Advanced Geofencing: Membuat 'pagar virtual' dan mencatat waktu Check-in/out.",
        "Smart Reporting: Visualisasi rute historis (Playback) dan ekspor PDF.",
        "Driver Management: CRUD data pengemudi & cetak ID Card."
      ],
      flow: "Device GPS mengirim data -> Server menerima via API -> Broadcast via WebSocket -> Admin Dashboard update posisi di Peta.",
      // Ganti link gambar ini dengan screenshot dashboard lu nanti
      images: ["/images/hero-workspace.jpg"] 
    }
  },
  {
    title: "G-Service Management",
    category: "After Sales ERP",
    tech: ["Laravel 12", "Gemini AI", "Laravel Turbo", "MySQL"],
    description: "ERP manajemen servis end-to-end dengan diagnosa AI dan tracking publik.",
    detail: {
      problem: "Proses servis manual menyebabkan data tidak sinkron dan customer sulit melacak status perbaikan.",
      solution: "Digitalisasi seluruh alur servis dari penerimaan hingga penagihan dalam satu platform terpusat.",
      features: [
        "AI Diagnosis: Integrasi Gemini AI untuk saran solusi berdasarkan keluhan.",
        "Public Tracking: Customer bisa cek status unit via Serial Number.",
        "Financial Integration: Pembuatan Quotation dan Billing otomatis.",
        "Dashboard Statistik: Grafik performa teknisi dan status garansi."
      ],
      flow: "Unit Masuk -> AI Diagnosa -> Teknisi Kerja -> Approval Customer -> Billing -> Unit Keluar.",
      images: ["/images/hero-workspace.jpg"]
    }
  },
  {
    title: "G-Attendance",
    category: "Workforce Mgmt",
    tech: ["Laravel 11", "Alpine.js", "GSAP", "Geo-Fencing"],
    description: "Sistem absensi modern dengan validasi hybrid (WiFi IP & GPS).",
    detail: {
      problem: "Kecurangan absensi dan kesulitan HR merekap data kehadiran manual.",
      solution: "Aplikasi absensi mobile-first dengan validasi lokasi ganda dan experience SPA yang mulus.",
      features: [
        "Hybrid Validation: Cek lokasi GPS (Haversine) dan IP WiFi kantor.",
        "Smooth UX: Transisi halaman tanpa reload menggunakan Swup/GSAP.",
        "Workflow Approval: Pengajuan cuti/lembur berjenjang.",
        "Rekap Otomatis: Laporan kehadiran bulanan siap cetak."
      ],
      flow: "User Login -> Cek Radius/WiFi -> Selfie -> Data Tersimpan -> Notifikasi ke Admin.",
      images: ["/images/hero-workspace.jpg"]
    }
  },
  {
    title: "Integrated PPDB System",
    category: "EdTech Platform",
    tech: ["Laravel", "Payment Gateway", "MySQL"],
    description: "Platform penerimaan siswa baru terintegrasi pembayaran digital.",
    detail: {
      problem: "Antrean pendaftaran fisik dan verifikasi pembayaran manual yang lambat.",
      solution: "Portal mandiri bagi calon siswa untuk mendaftar, membayar, dan tes secara online.",
      features: [
        "Payment Gateway: Integrasi QRIS/Virtual Account otomatis.",
        "CBT Online: Tes seleksi akademik langsung di platform.",
        "Verifikasi Berkas: Admin memvalidasi dokumen secara digital.",
        "Pengumuman Realtime: Status kelulusan bisa dicek siswa."
      ],
      flow: "Registrasi -> Bayar (Callback Gateway) -> Isi Form -> Tes Online -> Pengumuman.",
      images: ["/images/hero-workspace.jpg"]
    }
  }
];

export const skills = [
  { category: "Backend & Logic", items: ["Laravel 12", "PHP 8+", "Gemini AI", "Queue Jobs"] },
  { category: "Frontend", items: ["Next.js", "Alpine.js", "GSAP", "Tailwind CSS"] },
  { category: "Hardware/IoT", items: ["RFID & BLE", "AutoID (Zebra/Honeywell)", "IoT Integration"] },
  { category: "Tools & Infra", items: ["Linux (Ubuntu)", "Docker", "Git", "MySQL"] }
];

export const certificates = [
  { title: "Honeywell Technical Accreditation", image: "https://i.imgur.com/OIdmpsL.jpeg" },
  { title: "Fortinet NSE 1 Network Security", image: "https://i.imgur.com/ygRaqwP.jpeg" },
  { title: "Fortinet NSE 2 Network Security", image: "https://i.imgur.com/aOPF9M3.jpeg" },
  { title: "Fortinet NSE 3 Network Security", image: "https://i.imgur.com/FYpb5I2.jpeg" },
  { title: "The Evolution of Cybersecurity", image: "https://i.imgur.com/TQpuxvZ.jpeg" },
  { title: "Web Design Certificate", image: "https://i.imgur.com/3bfHrk5.jpeg" }
];

export const education = [
  {
    school: "Universitas Terbuka",
    degree: "S1 Sistem Informasi",
    gpa: "3.06",
    year: "2023 - Sekarang",
    desc: "Fokus pada Manajemen Sistem Informasi dan pengembangan teknologi."
  }
];

export const htbModules = [
  "Operating System Fundamentals",
  "Linux Fundamentals",
  "Introduction to Bash Scripting",
  "Introduction to Networking",
  "Using the Metasploit Framework",
  "Windows Fundamentals",
  "Attacking Web Applications with Ffuf",
  "Introduction to Active Directory"
];