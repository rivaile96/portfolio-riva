// app/data.js

export const personalInfo = {
  name: "Riva Imanudin",
  role: "Cyber Security Specialist & Fullstack Dev",
  // Ringkasan profesional
  summary: `I have been working for 4 years in the IT field, covering areas such as Networking, AutoID/Mobile Computers, Barcode Printers & Scanners, and Cyber Security. I enjoy exploring new technologies and finding ways to apply them to solve problems.`,
  email: "rifaimanudin@gmail.com",
  phone: "6287801177413",
  linkedin: "https://www.linkedin.com/in/rivaimanudin/",
  github: "https://github.com/rivaile96",
  location: "Jakarta Selatan",
  cvFile: "/cv.pdf", // Link ke file yang sudah di-rename
  htbFile: "/transcript.pdf" // Link ke file yang sudah di-rename
};

export const experience = [
  {
    date: "2024 - Sekarang",
    title: "Service & Warranty Coordinator",
    company: "PT. Wahana Datarindo Sempurna",
    points: [
      "Mengelola siklus hidup RMA (Return Merchandise Authorization) unit Auto-ID.",
      "Validasi garansi resmi dan komunikasi vendor prinsipal.",
      "Input data tiket perbaikan ke sistem ERP perusahaan.",
      "Menyiapkan dokumen Delivery Notes, Laporan Kerja, dan Billing.",
      "Koordinasi lintas divisi untuk memastikan SLA tercapai."
    ]
  },
  {
    date: "2024",
    title: "IT Support Specialist",
    company: "PT. Wahana Datarindo Sempurna",
    points: [
      "Diagnosa hardware level mendalam (Barcode Scanner, Printer, RFID).",
      "Instalasi dan konfigurasi perangkat IT on-site di lokasi klien.",
      "Memberikan pelatihan teknis dan demo produk kepada user."
    ]
  },
  {
    date: "2016 - 2018",
    title: "IT Helpdesk",
    company: "Dinas Koperasi",
    points: [
      "Konfigurasi jaringan dan stabilitas konektivitas internet.",
      "Support teknis harian hardware & software untuk staff.",
      "Maintenance rutin sistem operasional."
    ]
  }
];

export const education = [
  {
    school: "Universitas Terbuka",
    degree: "S1 Sistem Informasi",
    gpa: "3.06",
    year: "2023 - Sekarang",
    desc: "Fokus pada Manajemen Sistem Informasi."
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

export const projects = [
  {
    title: "G-Track System",
    category: "IoT Tracking",
    tech: ["Laravel 12", "WebSocket", "Leaflet"],
    description: "Sistem monitoring aset real-time dengan live telemetry dan geofencing."
  },
  {
    title: "G-Service ERP",
    category: "Management",
    tech: ["Laravel", "Gemini AI", "MySQL"],
    description: "ERP manajemen servis lengkap dengan diagnosa AI dan tracking publik."
  },
  {
    title: "G-Attendance",
    category: "HR System",
    tech: ["Laravel", "Alpine.js", "Geo-Fencing"],
    description: "Absensi digital dengan validasi lokasi hybrid (GPS & WiFi)."
  },
  {
    title: "Integrated PPDB",
    category: "EdTech",
    tech: ["Laravel", "Payment Gateway"],
    description: "Platform pendaftaran siswa baru dengan pembayaran digital otomatis."
  }
];

export const skills = [
  { category: "Backend", items: ["Laravel", "PHP", "Python", "Node.js"] },
  { category: "Frontend", items: ["Next.js", "React", "Tailwind", "GSAP"] },
  { category: "Hardware", items: ["RFID/NFC", "AutoID Devices", "IoT Serial"] },
  { category: "Tools", items: ["Linux", "Docker", "Git", "Burp Suite"] }
];

export const certificates = [
  { title: "Honeywell Technical Accreditation", image: "https://i.imgur.com/OIdmpsL.jpeg" },
  { title: "Fortinet NSE 1", image: "https://i.imgur.com/ygRaqwP.jpeg" },
  { title: "Fortinet NSE 2", image: "https://i.imgur.com/aOPF9M3.jpeg" },
  { title: "Fortinet NSE 3", image: "https://i.imgur.com/FYpb5I2.jpeg" },
  { title: "Cybersecurity Evolution", image: "https://i.imgur.com/TQpuxvZ.jpeg" },
  { title: "Web Design", image: "https://i.imgur.com/3bfHrk5.jpeg" }
];