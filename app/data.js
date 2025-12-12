// app/data.js

// ==============================
// PERSONAL INFO
// ==============================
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

// ==============================
// EXPERIENCE
// ==============================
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

// ==============================
// PROJECTS
// ==============================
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
      images: ["/projects/g-track/dashboard.jpg"]
    }
  },
  {
    title: "G-Service Management (Genesis Eco)",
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
      images: ["/projects/g-service/main-dashboard.jpg"]
    }
  },
  {
    title: "G-Attendance (Genesis Eco)",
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
      images: ["/projects/g-attendance/login-screen.jpg"]
    }
  },
  {
    title: "G-Activity (Genesis Eco)",
    category: "Sales Ops & CRM",
    tech: ["Laravel", "React.js", "MySQL", "WebSockets"], // Tech stack sesuai request
    description: "Platform kolaborasi Sales & Support untuk manajemen meeting, database customer (CRM), dan reimbursement.",
    detail: {
      problem: "Koordinasi jadwal demo/meeting antara Sales dan Technical Support sering bentrok, Manager sulit memantau alokasi tim di lapangan, dan data kontak PIC customer tidak tersentralisasi.",
      solution: "Digitalisasi alur kolaborasi Sales-Support dengan sistem approval Manager, database CRM terpusat, dan fitur tracking aktivitas harian beserta reimbursement.",
      features: [
        "Resource Request Flow: Sales request pendampingan -> Approval & Assignment oleh Manager -> Notifikasi ke Support.",
        "Customer CRM: Database lengkap PIC perusahaan dan histori progres prospek (Leads).",
        "Activity Log & Reimbursement: Pencatatan aktivitas harian (kantor/lapangan) dan pengajuan klaim biaya operasional.",
        "Smart Notification: Sistem notifikasi real-time untuk assignment tugas meeting/demo."
      ],
      flow: "Sales Request Support -> Manager Assign Tim -> Notif ke Support -> Support Accept/Decline (with Reason) -> Activity Logged.",
      images: ["/projects/g-activity/2.png"] // Jangan lupa siapin folder & gambarnya di public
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
      images: ["/projects/ppdb/1.jpg"]
    }
  }
];

// ==============================
// 🔥 SKILLS (UPDATED TOTAL)
// ==============================
export const skills = [
  { 
    category: "Fullstack Web Dev", 
    items: [
      "Laravel 12", 
      "Next.js & React", 
      "PHP 8+", 
      "Alpine.js & GSAP", 
      "Tailwind CSS",
      "WebSocket (Reverb)"
    ] 
  },
  { 
    category: "AutoID & IoT Integration", 
    items: [
      "RFID & NFC Implementation", 
      "Bluetooth Low Energy (BLE)", 
      "Scanner (Zebra/Honeywell/Etc)", 
      "Barcode Printers & POS System", 
      "Serial Communication Integration"
    ] 
  },
  { 
    category: "Cyber Security", 
    items: [
      "Penetration Testing", 
      "Vulnerability Scanning", 
      "Information Gathering", 
      "SQL Injection & XSS Analysis", 
      "Nmap, Burp Suite & Metasploit"
    ] 
  },
  { 
    category: "Server & Data Mgmt", 
    items: [
      "Linux Server (Ubuntu/Kali)", 
      "Database Management (MySQL)", 
      "Data Backup & Recovery", 
      "Docker Containerization", 
      "Nginx/Apache Configuration",
      "Git Version Control"
    ] 
  }
];

// ==============================
// CERTIFICATES
// ==============================
export const certificates = [
  { title: "Honeywell Technical Accreditation", image: "https://i.imgur.com/OIdmpsL.jpeg" },
  { title: "Fortinet NSE 1 Network Security", image: "https://i.imgur.com/ygRaqwP.jpeg" },
  { title: "Fortinet NSE 2 Network Security", image: "https://i.imgur.com/aOPF9M3.jpeg" },
  { title: "Fortinet NSE 3 Network Security", image: "https://i.imgur.com/FYpb5I2.jpeg" },
  { title: "The Evolution of Cybersecurity", image: "https://i.imgur.com/TQpuxvZ.jpeg" },
  { title: "Web Design Certificate", image: "https://i.imgur.com/3bfHrk5.jpeg" }
];

// ==============================
// EDUCATION
// ==============================
export const education = [
  {
    school: "Universitas Terbuka",
    degree: "S1 Sistem Informasi",
    gpa: "3.06",
    year: "2023 - Sekarang",
    desc: "Fokus pada Manajemen Sistem Informasi dan pengembangan teknologi."
  }
];

// ==============================
// HACKTHEBOX MODULES
// ==============================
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
