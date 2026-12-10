export type Lang = "en" | "id";

export interface NavItem {
  num: string;
  id: string;
  label: string;
  subtitle: string;
  previewImage: string;
  previewTag: string;
}

export interface BatikScreen {
  id: string;
  code: string;
  label: string;
  caption: string;
  image: string;
  alt: string;
  telemetry: string;
}

export interface CredentialItem {
  id: string;
  year: string;
  title: string;
  issuer: string;
  tag: string;
  summary: string;
  image: string;
  file: string;
  isPdf: boolean;
}

export interface OffGridPhoto {
  id: string;
  title: string;
  location: string;
  coords: string;
  note: string;
  image: string;
  alt: string;
  ratio: "hero" | "tall" | "wide";
}

export interface PortfolioCopy {
  skipLink: string;
  intro: {
    phaseStandby: string;
    phaseBooting: string;
    phaseCalibrating: string;
    phaseSign: string;
    phaseReady: string;
    powerLabel: string;
    verifiedLabel: string;
    scrollCue: string;
    skip: string;
  };
  nav: {
    status: string;
    menuOpen: string;
    menuClose: string;
    menuEyebrow: string;
    directLinks: string;
    localTimeLabel: string;
    items: NavItem[];
  };
  preloader: {
    kicker: string;
    skip: string;
  };
  hero: {
    statusBadge: string;
    location: string;
    edition: string;
    headlineLine1: string;
    headlineItalic: string;
    headlineLine3: string;
    lede: string;
    ctaPrimary: string;
    ctaSecondary: string;
    visionHintDesktop: string;
    visionToggleOn: string;
    visionToggleOff: string;
    visionTag: string;
    visionClass: string;
    visionConfidence: string;
    scrollPrompt: string;
    metrics: Array<{
      value: number;
      decimals?: number;
      prefix?: string;
      suffix?: string;
      label: string;
      sub: string;
    }>;
  };
  marquee: string[];
  batik: {
    eyebrow: string;
    titleStart: string;
    titleItalic: string;
    subtitle: string;
    badge: string;
    headline: string;
    body: string;
    liveCta: string;
    sourceCta: string;
    techStack: string[];
    screens: BatikScreen[];
    kpis: Array<{
      label: string;
      value: string;
      detail: string;
    }>;
    pipelineLabel: string;
    pipeline: Array<{
      step: string;
      title: string;
      meta: string;
    }>;
  };
  systems: {
    eyebrow: string;
    titleStart: string;
    titleItalic: string;
    intro: string;
    exploreRepo: string;
    viewRepo: string;
    ecommerce: {
      index: string;
      type: string;
      title: string;
      description: string;
      tags: string[];
      repo: string;
    };
    flight: {
      index: string;
      type: string;
      title: string;
      description: string;
      tags: string[];
      repo: string;
      boardTitle: string;
      boardLive: string;
      boardFooter: string;
    };
    payroll: {
      index: string;
      type: string;
      title: string;
      description: string;
      tags: string[];
      repo: string;
    };
  };
  manifesto: {
    eyebrow: string;
    titleLine1: string;
    titleItalic: string;
    lead: string;
    paragraphs: string[];
    signatureCaption: string;
    skillsEyebrow: string;
    skills: Array<{
      index: string;
      label: string;
      items: string[];
    }>;
    experienceEyebrow: string;
    experienceTitleStart: string;
    experienceTitleItalic: string;
    experienceIntro: string;
    experience: Array<{
      period: string;
      org: string;
      role: string;
      description: string;
      metric: string;
      metricLabel: string;
    }>;
  };
  archive: {
    eyebrow: string;
    titleStart: string;
    titleItalic: string;
    intro: string;
    inspectLabel: string;
    openOriginal: string;
    openPdf: string;
    closeModal: string;
    credentials: CredentialItem[];
  };
  offGrid: {
    eyebrow: string;
    titleLine1: string;
    titleItalic: string;
    body: string;
    photos: OffGridPhoto[];
  };
  footer: {
    eyebrow: string;
    headlineLine1: string;
    headlineItalic: string;
    copyEmail: string;
    copiedEmail: string;
    whatsappLabel: string;
    linkedinLabel: string;
    linkedinAction: string;
    githubLabel: string;
    githubAction: string;
    availability: string;
    builtIn: string;
    backToTop: string;
    localClockPrefix: string;
  };
}

export const content: Record<Lang, PortfolioCopy> = {
  en: {
    skipLink: "Skip to flagship work",
    intro: {
      phaseStandby: "STANDBY · SCROLL TO INITIALIZE",
      phaseBooting: "BOOTING NEURAL ENGINE...",
      phaseCalibrating: "CALIBRATING AI VISION HUD...",
      phaseSign: "VERIFYING BUILDER SIGNATURE...",
      phaseReady: "ACCESS GRANTED · ENTERING PORTFOLIO",
      powerLabel: "CORE SYNC",
      verifiedLabel: "IDENTITY AUTHENTICATED",
      scrollCue: "SCROLL DOWN TO BOOT",
      skip: "SKIP INTRO",
    },
    nav: {
      status: "OPEN FOR AI / ML",
      menuOpen: "MENU",
      menuClose: "CLOSE",
      menuEyebrow: "NAVIGATION // PORTFOLIO 2026",
      directLinks: "DIRECT CHANNELS",
      localTimeLabel: "JAKARTA LOCAL TIME",
      items: [
        {
          num: "01",
          id: "work",
          label: "IN THE LAB",
          subtitle: "BatikAI · Flagship Computer Vision Product",
          previewImage: "/batikai-full-v2.png",
          previewTag: "FLAGSHIP // EFFICIENTNETV2B0",
        },
        {
          num: "02",
          id: "systems",
          label: "SYSTEMS",
          subtitle: "Full-Stack E-Commerce, TCP Sockets & Desktop Tools",
          previewImage: "/ecommerce-homepage.png",
          previewTag: "ENGINEERING // FULL-STACK",
        },
        {
          num: "03",
          id: "about",
          label: "MANIFESTO",
          subtitle: "Approach, AI Stack & Gunadarma Teaching",
          previewImage: "/mufli-shirakawa-hero.jpg",
          previewTag: "BUILDER // SHIRAKAWA-GO · JKT",
        },
        {
          num: "04",
          id: "archive",
          label: "THE ARCHIVE",
          subtitle: "Anthropic Claude Academy & Codefest Credentials",
          previewImage: "/claude-ai-fluency-builders-2026.png",
          previewTag: "VERIFIED // 05 ARTIFACTS",
        },
        {
          num: "05",
          id: "off-grid",
          label: "OFF THE GRID",
          subtitle: "Beyond the Screen · Kyoto, Shibuya & Urban Culture",
          previewImage: "/mufli-beyond.jpg",
          previewTag: "JOURNAL // JAPAN",
        },
        {
          num: "06",
          id: "contact",
          label: "CONTACT",
          subtitle: "Internships, Roles & Collaborations",
          previewImage: "/mufli-street-car-v2.jpeg",
          previewTag: "SIGNAL // AVAILABLE NOW",
        },
      ],
    },
    preloader: {
      kicker: "INITIALIZING PORTFOLIO TELEMETRY",
      skip: "SKIP",
    },
    hero: {
      statusBadge: "OPEN TO AI / ML & SWE INTERNSHIPS",
      location: "INFORMATICS GRADUATE · SOUTH JAKARTA",
      edition: "EDITION // 2026",
      headlineLine1: "I BUILD",
      headlineItalic: "practical AI",
      headlineLine3: "THAT SHIPS.",
      lede: "I'm Mufli Agnal — combining computer vision, machine learning, and hands-on LLM fluency to turn research questions into deployed, human-centered software.",
      ctaPrimary: "Enter the lab",
      ctaSecondary: "GitHub",
      visionHintDesktop: "HOVER PORTRAIT TO SCAN AI VISION",
      visionToggleOn: "AI VISION: ON",
      visionToggleOff: "AI VISION: OFF",
      visionTag: "NEURAL SCAN // ACTIVE",
      visionClass: "SUBJECT: MUFLI AGNAL · AI BUILDER",
      visionConfidence: "CONFIDENCE 99.4% · EFFICIENTNETV2B0",
      scrollPrompt: "SCROLL TO EXPLORE",
      metrics: [
        { value: 3.63, decimals: 2, label: "GPA / 4.00", sub: "Gunadarma Informatics" },
        { value: 86.88, decimals: 2, suffix: "%", label: "ML ACCURACY", sub: "EfficientNetV2B0 Eval" },
        { value: 20, label: "BATIK CLASSES", sub: "Nusantara Heritage CV" },
        { value: 2, prefix: "#", label: "CODEFEST 01", sub: "2nd Champion · 2023" },
      ],
    },
    marquee: [
      "EFFICIENTNETV2B0",
      "COMPUTER VISION",
      "LLM FLUENCY",
      "GOOGLE CLOUD RUN",
      "FULL-STACK SYSTEMS",
      "TENSORFLOW & KERAS",
      "TCP REAL-TIME SOCKETS",
      "PRACTICAL AI",
    ],
    batik: {
      eyebrow: "01 // IN THE LAB · FLAGSHIP CASE STUDY",
      titleStart: "FROM RESEARCH QUESTION TO",
      titleItalic: "working AI.",
      subtitle:
        "Built end-to-end as my undergraduate thesis — moving past static notebooks into a containerized Cloud Run computer vision web app.",
      badge: "BATIKAI · MODEL V2 · DEPLOYED",
      headline: "Classifying Indonesia's batik heritage with computer vision.",
      body: "A production machine-learning web application that identifies 20 Nusantara batik motifs using transfer learning, surfaces Top-3 probability bars, and pairs each prediction with cultural origin context.",
      liveCta: "Launch live app",
      sourceCta: "Source code",
      techStack: ["TensorFlow", "EfficientNetV2B0", "Flask", "Docker", "Cloud Run"],
      screens: [
        {
          id: "overview",
          code: "01",
          label: "Overview",
          caption: "Public landing interface introducing the EfficientNetV2B0 Model V2 workflow.",
          image: "/batikai-full-v2.png",
          alt: "BatikAI homepage introducing the 20-class Indonesian batik computer vision classifier",
          telemetry: "INPUT 224×224 · 20 MOTIFS · CLOUD RUN",
        },
        {
          id: "scanner",
          code: "02",
          label: "Scanner UI",
          caption: "Drag-and-drop image upload and live camera capture with automatic 224×224 preprocessing.",
          image: "/batikai-001.png",
          alt: "BatikAI scanner interface supporting drag-and-drop uploads and live camera capture",
          telemetry: "JPG · PNG · WEBP · BMP · MAX 10MB",
        },
        {
          id: "prediction",
          code: "03",
          label: "Prediction",
          caption: "Real inference output classifying Batik Megamendung (West Java) with Top-3 confidence and cultural notes.",
          image: "/batikai-002.jpg",
          alt: "BatikAI prediction screen showing Batik Megamendung classified at 100 percent confidence",
          telemetry: "PREDICTION: MEGAMENDUNG · CONF 100.0%",
        },
        {
          id: "dataset",
          code: "04",
          label: "20 Motifs",
          caption: "Research configuration showing 800 curated images (80:20 split) spanning 20 Nusantara batik classes.",
          image: "/batikai-004.jpg",
          alt: "BatikAI research configuration detailing 800 images, 80:20 split, and all 20 motif classes",
          telemetry: "640 TRAIN / 160 EVAL · MACRO F1 86.32%",
        },
      ],
      kpis: [
        {
          label: "Evaluation accuracy",
          value: "86.875%",
          detail: "139 of 160 held-out evaluation images classified accurately.",
        },
        {
          label: "External wild test",
          value: "80%",
          detail: "16 matched predictions across 20 unseen internet images.",
        },
        {
          label: "User acceptance",
          value: "98.8%",
          detail: "20 respondents evaluated clarity, speed, and usability.",
        },
        {
          label: "Black-box QA",
          value: "17/17",
          detail: "Every functional test scenario passed expected outputs.",
        },
      ],
      pipelineLabel: "MODEL-TO-PRODUCTION PIPELINE",
      pipeline: [
        { step: "01", title: "Problem Framing", meta: "Heritage CV scope" },
        { step: "02", title: "800-Image Dataset", meta: "20 balanced classes" },
        { step: "03", title: "Transfer Learning", meta: "EfficientNetV2B0" },
        { step: "04", title: "Rigorous Eval", meta: "Eval + UAT + QA" },
        { step: "05", title: "Cloud Deployment", meta: "Docker + Cloud Run" },
      ],
    },
    systems: {
      eyebrow: "02 // SELECTED SYSTEMS",
      titleStart: "ENGINEERING BEYOND",
      titleItalic: "the model.",
      intro:
        "Software builds exploring structured databases, multi-client real-time networking, and practical product interfaces.",
      exploreRepo: "Explore repository",
      viewRepo: "View repository",
      ecommerce: {
        index: "01",
        type: "FULL-STACK WEB APPLICATION",
        title: "Computer Components E-Commerce",
        description:
          "A PHP and MySQL hardware storefront featuring technical spec filters, cart, wishlist, simulated checkout, and full customer + admin workflows.",
        tags: ["PHP", "MySQL", "JavaScript", "UI/UX"],
        repo: "https://github.com/LytroPlay/Website-Ecommerce-Komputer-Dengan-Filtering-Teknis",
      },
      flight: {
        index: "02",
        type: "REAL-TIME CLIENT–SERVER SYSTEM",
        title: "Flight Information System",
        description:
          "A Python client–server desktop architecture broadcasting live schedule changes simultaneously to multiple connected clients via TCP sockets and threading.",
        tags: ["Python", "TCP Socket", "Threading", "Tkinter"],
        repo: "https://github.com/LytroPlay/-SISTEM-INFORMASI-JADWAL-PENERBANGAN-REALTIME-BERBASIS-CLIENT-SERVER-MENGGUNAKAN-PYTHON",
        boardTitle: "DEPARTURES // TCP STREAM",
        boardLive: "LIVE SYNC",
        boardFooter: "PORT 5050 · MULTI-THREADED BROADCAST",
      },
      payroll: {
        index: "03",
        type: "DESKTOP PRODUCTIVITY TOOL",
        title: "Attendance & Payroll App",
        description:
          "Employee records, daily attendance logs, automated hourly and overtime salary computation, plus one-click Excel report export.",
        tags: ["Python", "Desktop UI", "Excel Export"],
        repo: "https://github.com/LytroPlay/App-Absensi-dan-gaji-karyawan-simple",
      },
    },
    manifesto: {
      eyebrow: "03 // MANIFESTO & CAPABILITIES",
      titleLine1: "CURIOUS BY NATURE.",
      titleItalic: "Rigorous by practice.",
      lead: "I'm an Informatics graduate from Gunadarma University who loves understanding how AI works under the hood — then finding a crisp, practical way to ship it.",
      paragraphs: [
        "My engineering foundation began with web systems, Java, relational databases, and competitive programming. It evolved into machine learning through my thesis: curating data, training, evaluating, and deploying a live vision classifier instead of stopping at a Jupyter notebook.",
        "Day-to-day, I collaborate across ChatGPT, Claude, Kimi, and GLM for research, prompt architecture, prototyping, debugging, and documentation — always verifying outputs critically and staying grounded in model limitations. I'm looking for a team where I can learn rapidly, execute carefully, and grow into a high-impact AI or ML engineer.",
      ],
      signatureCaption: "MUFLI AGNAL NOORSHODIQ · SOUTH JAKARTA",
      skillsEyebrow: "TECHNICAL STACK // 04 DOMAINS",
      skills: [
        {
          index: "01",
          label: "Machine Learning",
          items: ["Python", "TensorFlow / Keras", "CNN", "Transfer Learning", "Model Evaluation", "NumPy"],
        },
        {
          index: "02",
          label: "Build & Deploy",
          items: ["Flask", "Docker", "Google Cloud Run", "Git / GitHub", "REST APIs", "Black-box Testing"],
        },
        {
          index: "03",
          label: "Software Engineering",
          items: ["JavaScript", "Node.js", "WebSocket", "Java", "PHP", "MySQL", "PostgreSQL"],
        },
        {
          index: "04",
          label: "LLM & AI Fluency",
          items: ["ChatGPT", "Claude", "Kimi", "GLM", "Prompt Design", "Output Verification"],
        },
      ],
      experienceEyebrow: "04 // EXPERIENCE & TEACHING",
      experienceTitleStart: "LEARN, TEACH,",
      experienceTitleItalic: "repeat.",
      experienceIntro:
        "Teaching sharpened how I break down complex technical concepts and support teammates with different learning paces.",
      experience: [
        {
          period: "APR — SEP 2024",
          org: "Lembaga Pengembangan Komputer · Gunadarma University",
          role: "Java Practicum Instructor",
          description:
            "Delivered beginner Java fundamentals across 10 structured modules and mentored 18 students through completing their practicum projects on schedule.",
          metric: "18",
          metricLabel: "learners mentored",
        },
        {
          period: "SEP 2023 — SEP 2024",
          org: "Lembaga Pengembangan Komputer · Gunadarma University",
          role: "Laboratory Assistant",
          description:
            "Guided 30–40 students per lab session across Database Systems, Java, and Web Programming practical courses.",
          metric: "30–40",
          metricLabel: "students / session",
        },
      ],
    },
    archive: {
      eyebrow: "05 // THE ARCHIVE · CREDENTIALS VAULT",
      titleStart: "PROOF OF",
      titleItalic: "progress.",
      intro:
        "Verified milestones in LLM engineering fluency, competitive problem-solving, and backend craftsmanship. Click any artifact to inspect.",
      inspectLabel: "Inspect",
      openOriginal: "Open full image",
      openPdf: "Open PDF certificate",
      closeModal: "Close inspector",
      credentials: [
        {
          id: "ai-fluency",
          year: "2026",
          title: "AI Fluency for Builders",
          issuer: "Claude Academy · Anthropic · Sep 2026",
          tag: "VERIFIED LLM COURSE",
          summary:
            "Applied AI builder workflow covering structured prompting, delegation, evaluation discipline, and safe integration of modern LLMs into engineering tasks.",
          image: "/claude-ai-fluency-builders-2026.png",
          file: "/claude-ai-fluency-builders-2026.png",
          isPdf: false,
        },
        {
          id: "claude-101",
          year: "2026",
          title: "Claude 101",
          issuer: "Claude Academy · Anthropic · Sep 2026",
          tag: "VERIFIED LLM COURSE",
          summary:
            "Foundational fluency in working with Claude effectively across reasoning, technical writing, debugging, and iterative analysis.",
          image: "/claude-101-course-2026.png",
          file: "/claude-101-course-2026.png",
          isPdf: false,
        },
        {
          id: "codefest",
          year: "2023",
          title: "2nd Champion — Codefest 01",
          issuer: "Gunadarma I/O · 2023",
          tag: "COMPETITION AWARD",
          summary:
            "Earned 2nd place in Codefest 01, demonstrating algorithmic clarity and team execution under timed competitive pressure.",
          image: "/cert-codefest.png",
          file: "/codefest-2023.pdf",
          isPdf: true,
        },
        {
          id: "competitive",
          year: "2023",
          title: "Competitive Programming",
          issuer: "Gunadarma I/O · 360 minutes",
          tag: "TECHNICAL CLASS",
          summary:
            "Intensive algorithmic problem-solving training covering complexity analysis, data structures, and edge-case testing.",
          image: "/cert-competitive.png",
          file: "/competitive-programming.pdf",
          isPdf: true,
        },
        {
          id: "backend",
          year: "2023",
          title: "Back End Weekly Class",
          issuer: "Gunadarma I/O · 450 minutes",
          tag: "TECHNICAL CLASS",
          summary:
            "Hands-on backend architecture series covering REST APIs, database modeling, and server-side application patterns.",
          image: "/cert-backend.png",
          file: "/backend-weekly-class.pdf",
          isPdf: true,
        },
      ],
    },
    offGrid: {
      eyebrow: "06 // OFF THE GRID · BEYOND THE SCREEN",
      titleLine1: "TECHNOLOGY IS HOW I BUILD.",
      titleItalic: "Curiosity is why.",
      body: "Stepping away from the terminal keeps my eye sharp. Exploring new cities, architecture, and cultures fuels the exact same habit I bring to engineering: observe closely, ask sharper questions, and notice the details others skip.",
      photos: [
        {
          id: "kyoto",
          title: "Fushimi Inari Torii",
          location: "KYOTO, JAPAN",
          coords: "34.9671° N · 135.7727° E",
          note: "Rhythm, repetition, and vermilion geometry.",
          image: "/mufli-beyond.jpg",
          alt: "Mufli standing inside the vermilion torii gates of Fushimi Inari Shrine in Kyoto, Japan",
          ratio: "hero",
        },
        {
          id: "shibuya",
          title: "Shibuya Crossing",
          location: "TOKYO, JAPAN",
          coords: "35.6595° N · 139.7004° E",
          note: "High-density human systems moving in sync.",
          image: "/mufli-shibuya-v2.webp",
          alt: "Mufli in a navy and cobalt jacket at Shibuya Crossing in Tokyo under clear blue skies",
          ratio: "tall",
        },
        {
          id: "street",
          title: "Quiet Urban Frame",
          location: "JAPAN STREET",
          coords: "35.6762° N · 139.6503° E",
          note: "Stillness and motion side by side.",
          image: "/mufli-street-car-v2.jpeg",
          alt: "Mufli on a calm Japanese city sidewalk with a passing car in motion",
          ratio: "wide",
        },
      ],
    },
    footer: {
      eyebrow: "07 // SIGNAL & CONTACT",
      headlineLine1: "LET'S BUILD WHAT'S",
      headlineItalic: "next.",
      copyEmail: "Copy email",
      copiedEmail: "Copied to clipboard",
      whatsappLabel: "WHATSAPP",
      linkedinLabel: "LINKEDIN",
      linkedinAction: "Connect professionally",
      githubLabel: "GITHUB",
      githubAction: "@LytroPlay",
      availability: "AVAILABLE FOR INTERNSHIPS · AI / ML / SOFTWARE ENGINEERING",
      builtIn: "CRAFTED IN SOUTH JAKARTA · © 2026 MUFLI AGNAL",
      backToTop: "BACK TO TOP",
      localClockPrefix: "JKT",
    },
  },
  id: {
    skipLink: "Lompat ke karya utama",
    intro: {
      phaseStandby: "SIAGA · GULIR UNTUK INISIALISASI",
      phaseBooting: "MEMUAT MESIN NEURAL...",
      phaseCalibrating: "KALIBRASI HUD AI VISION...",
      phaseSign: "MEMVERIFIKASI TANDA TANGAN...",
      phaseReady: "AKSES DITERIMA · MEMBUKA PORTOFOLIO",
      powerLabel: "SINKRON INTI",
      verifiedLabel: "IDENTITAS TERVERIFIKASI",
      scrollCue: "GULIR KE BAWAH UNTUK MULAI",
      skip: "LEWATI INTRO",
    },
    nav: {
      status: "TERBUKA UNTUK AI / ML",
      menuOpen: "MENU",
      menuClose: "TUTUP",
      menuEyebrow: "NAVIGASI // PORTOFOLIO 2026",
      directLinks: "KONTAK LANGSUNG",
      localTimeLabel: "WAKTU LOKAL JAKARTA",
      items: [
        {
          num: "01",
          id: "work",
          label: "IN THE LAB",
          subtitle: "BatikAI · Produk Computer Vision Utama",
          previewImage: "/batikai-full-v2.png",
          previewTag: "UTAMA // EFFICIENTNETV2B0",
        },
        {
          num: "02",
          id: "systems",
          label: "SISTEM",
          subtitle: "E-Commerce Full-Stack, Socket TCP & Aplikasi Desktop",
          previewImage: "/ecommerce-homepage.png",
          previewTag: "REKAYASA // FULL-STACK",
        },
        {
          num: "03",
          id: "about",
          label: "MANIFESTO",
          subtitle: "Pendekatan, Stack AI & Pengalaman Mengajar Gunadarma",
          previewImage: "/mufli-shirakawa-hero.jpg",
          previewTag: "BUILDER // SHIRAKAWA-GO · JKT",
        },
        {
          num: "04",
          id: "archive",
          label: "ARSIP",
          subtitle: "Sertifikasi Anthropic Claude Academy & Codefest",
          previewImage: "/claude-ai-fluency-builders-2026.png",
          previewTag: "TERVERIFIKASI // 05 ARTEFAK",
        },
        {
          num: "05",
          id: "off-grid",
          label: "OFF THE GRID",
          subtitle: "Di Balik Layar · Kyoto, Shibuya & Eksplorasi Budaya",
          previewImage: "/mufli-beyond.jpg",
          previewTag: "JURNAL // JEPANG",
        },
        {
          num: "06",
          id: "contact",
          label: "KONTAK",
          subtitle: "Magang, Kolaborasi & Peluang Karier",
          previewImage: "/mufli-street-car-v2.jpeg",
          previewTag: "SINYAL // TERSEDIA SEKARANG",
        },
      ],
    },
    preloader: {
      kicker: "MEMUAT TELEMETRI PORTOFOLIO",
      skip: "LEWATI",
    },
    hero: {
      statusBadge: "TERBUKA UNTUK MAGANG AI / ML & SWE",
      location: "LULUSAN INFORMATIKA · JAKARTA SELATAN",
      edition: "EDISI // 2026",
      headlineLine1: "MEMBANGUN",
      headlineItalic: "AI praktis",
      headlineLine3: "YANG SIAP JALAN.",
      lede: "Saya Mufli Agnal — memadukan computer vision, machine learning, dan penguasaan LLM untuk mengubah pertanyaan riset menjadi produk perangkat lunak yang benar-benar terpakai.",
      ctaPrimary: "Masuk ke lab",
      ctaSecondary: "GitHub",
      visionHintDesktop: "ARAHKAN KURSOR KE FOTO UNTUK AI VISION",
      visionToggleOn: "AI VISION: AKTIF",
      visionToggleOff: "AI VISION: MATI",
      visionTag: "PEMINDAIAN NEURAL // AKTIF",
      visionClass: "SUBJEK: MUFLI AGNAL · AI BUILDER",
      visionConfidence: "AKURASI 99.4% · EFFICIENTNETV2B0",
      scrollPrompt: "GULIR UNTUK JELAJAHI",
      metrics: [
        { value: 3.63, decimals: 2, label: "IPK / 4.00", sub: "Informatika Gunadarma" },
        { value: 86.88, decimals: 2, suffix: "%", label: "AKURASI ML", sub: "Evaluasi EfficientNetV2B0" },
        { value: 20, label: "KELAS BATIK", sub: "Computer Vision Nusantara" },
        { value: 2, prefix: "#", label: "CODEFEST 01", sub: "Juara 2 · 2023" },
      ],
    },
    marquee: [
      "EFFICIENTNETV2B0",
      "COMPUTER VISION",
      "LLM FLUENCY",
      "GOOGLE CLOUD RUN",
      "SISTEM FULL-STACK",
      "TENSORFLOW & KERAS",
      "REAL-TIME TCP SOCKET",
      "AI PRAKTIS",
    ],
    batik: {
      eyebrow: "01 // IN THE LAB · STUDI KASUS UTAMA",
      titleStart: "DARI PERTANYAAN RISET MENJADI",
      titleItalic: "AI yang bekerja.",
      subtitle:
        "Dibangun menyeluruh sebagai skripsi sarjana — melampaui notebook riset statis menuju aplikasi web computer vision terkontainerisasi di Cloud Run.",
      badge: "BATIKAI · MODEL V2 · LIVE",
      headline: "Mengklasifikasikan warisan batik Nusantara dengan computer vision.",
      body: "Produk machine learning siap pakai yang mengenali 20 motif batik Indonesia menggunakan transfer learning, menampilkan probabilitas Top-3, serta menyajikan konteks budaya di balik tiap prediksi.",
      liveCta: "Buka aplikasi live",
      sourceCta: "Kode sumber",
      techStack: ["TensorFlow", "EfficientNetV2B0", "Flask", "Docker", "Cloud Run"],
      screens: [
        {
          id: "overview",
          code: "01",
          label: "Beranda",
          caption: "Antarmuka publik yang memperkenalkan alur klasifikasi EfficientNetV2B0 Model V2.",
          image: "/batikai-full-v2.png",
          alt: "Halaman utama BatikAI yang memperkenalkan sistem klasifikasi 20 motif batik berbasis AI",
          telemetry: "INPUT 224×224 · 20 MOTIF · CLOUD RUN",
        },
        {
          id: "scanner",
          code: "02",
          label: "Scanner",
          caption: "Unggah seret-dan-lepas serta pemindaian kamera langsung dengan prapemrosesan otomatis 224×224 piksel.",
          image: "/batikai-001.png",
          alt: "Antarmuka scanner BatikAI dengan dukungan unggah gambar dan kamera langsung",
          telemetry: "JPG · PNG · WEBP · BMP · MAKS 10MB",
        },
        {
          id: "prediction",
          code: "03",
          label: "Hasil Prediksi",
          caption: "Hasil inferensi nyata mengklasifikasikan Batik Megamendung (Jawa Barat) lengkap dengan Top-3 dan catatan budaya.",
          image: "/batikai-002.jpg",
          alt: "Layar hasil prediksi BatikAI menampilkan Batik Megamendung dengan keyakinan 100 persen",
          telemetry: "PREDIKSI: MEGAMENDUNG · CONF 100.0%",
        },
        {
          id: "dataset",
          code: "04",
          label: "20 Motif",
          caption: "Konfigurasi riset berisi 800 citra terkurasi (pembagian 80:20) mencakup 20 kelas motif batik Nusantara.",
          image: "/batikai-004.jpg",
          alt: "Konfigurasi riset BatikAI memuat 800 citra, pembagian 80:20, dan 20 kelas motif batik",
          telemetry: "640 LATIH / 160 EVALUASI · MACRO F1 86.32%",
        },
      ],
      kpis: [
        {
          label: "Akurasi evaluasi",
          value: "86.875%",
          detail: "139 dari 160 citra evaluasi diklasifikasikan dengan tepat.",
        },
        {
          label: "Uji data eksternal",
          value: "80%",
          detail: "16 prediksi tepat dari 20 gambar baru dari internet.",
        },
        {
          label: "Penerimaan pengguna",
          value: "98.8%",
          detail: "Penilaian pengalaman produk dari 20 responden uji.",
        },
        {
          label: "Pengujian black-box",
          value: "17/17",
          detail: "Seluruh skenario fungsional menghasilkan keluaran sesuai.",
        },
      ],
      pipelineLabel: "ALUR MODEL HINGGA PRODUKSI",
      pipeline: [
        { step: "01", title: "Perumusan Masalah", meta: "Cakupan CV budaya" },
        { step: "02", title: "Dataset 800 Citra", meta: "20 kelas seimbang" },
        { step: "03", title: "Transfer Learning", meta: "EfficientNetV2B0" },
        { step: "04", title: "Evaluasi Ketat", meta: "Eval + UAT + QA" },
        { step: "05", title: "Deploy Cloud", meta: "Docker + Cloud Run" },
      ],
    },
    systems: {
      eyebrow: "02 // SISTEM TERPILIH",
      titleStart: "REKAYASA MELAMPAUI",
      titleItalic: "sekadar model.",
      intro:
        "Karya perangkat lunak yang mengeksplorasi basis data terstruktur, jaringan real-time multi-klien, dan antarmuka yang ramah pengguna.",
      exploreRepo: "Jelajahi repositori",
      viewRepo: "Lihat repositori",
      ecommerce: {
        index: "01",
        type: "APLIKASI WEB FULL-STACK",
        title: "E-Commerce Komponen Komputer",
        description:
          "Toko perangkat keras berbasis PHP dan MySQL dengan filter spesifikasi teknis, keranjang, wishlist, simulasi pembayaran, serta alur lengkap pelanggan dan admin.",
        tags: ["PHP", "MySQL", "JavaScript", "UI/UX"],
        repo: "https://github.com/LytroPlay/Website-Ecommerce-Komputer-Dengan-Filtering-Teknis",
      },
      flight: {
        index: "02",
        type: "SISTEM CLIENT–SERVER REAL-TIME",
        title: "Sistem Informasi Jadwal Penerbangan",
        description:
          "Aplikasi desktop client–server Python yang menyiarkan pembaruan jadwal secara serentak ke banyak klien menggunakan TCP socket dan multithreading.",
        tags: ["Python", "TCP Socket", "Threading", "Tkinter"],
        repo: "https://github.com/LytroPlay/-SISTEM-INFORMASI-JADWAL-PENERBANGAN-REALTIME-BERBASIS-CLIENT-SERVER-MENGGUNAKAN-PYTHON",
        boardTitle: "KEBERANGKATAN // ALIRAN TCP",
        boardLive: "SINKRON LIVE",
        boardFooter: "PORT 5050 · SIARAN MULTI-THREAD",
      },
      payroll: {
        index: "03",
        type: "APLIKASI PRODUKTIVITAS DESKTOP",
        title: "Aplikasi Absensi & Penggajian",
        description:
          "Pengelolaan data karyawan, pencatatan kehadiran, perhitungan gaji per jam dan lembur otomatis, serta ekspor laporan ke Excel.",
        tags: ["Python", "Desktop UI", "Ekspor Excel"],
        repo: "https://github.com/LytroPlay/App-Absensi-dan-gaji-karyawan-simple",
      },
    },
    manifesto: {
      eyebrow: "03 // MANIFESTO & KAPABILITAS",
      titleLine1: "PENASARAN SECARA ALAMI.",
      titleItalic: "Disiplin dalam praktik.",
      lead: "Saya lulusan Informatika Universitas Gunadarma yang senang memahami cara kerja AI secara mendalam — lalu mewujudkannya menjadi produk nyata yang siap dipakai.",
      paragraphs: [
        "Perjalanan teknik saya dimulai dari pengembangan web, Java, basis data, dan pemrograman kompetitif. Hal itu berkembang ke machine learning lewat skripsi: melatih, mengevaluasi, hingga men-deploy model klasifikasi citra ke cloud alih-alih berhenti di notebook.",
        "Sehari-hari saya memanfaatkan ChatGPT, Claude, Kimi, dan GLM untuk riset, perancangan prompt, prototyping, debugging, dan dokumentasi teknis — dengan disiplin verifikasi keluaran serta pemahaman terhadap batasan model. Saya mencari tim tempat saya dapat belajar cepat, berkontribusi teliti, dan bertumbuh sebagai AI / ML Engineer.",
      ],
      signatureCaption: "MUFLI AGNAL NOORSHODIQ · JAKARTA SELATAN",
      skillsEyebrow: "STACK TEKNIS // 04 DOMAIN",
      skills: [
        {
          index: "01",
          label: "Machine Learning",
          items: ["Python", "TensorFlow / Keras", "CNN", "Transfer Learning", "Evaluasi Model", "NumPy"],
        },
        {
          index: "02",
          label: "Build & Deploy",
          items: ["Flask", "Docker", "Google Cloud Run", "Git / GitHub", "REST API", "Black-box Testing"],
        },
        {
          index: "03",
          label: "Software Engineering",
          items: ["JavaScript", "Node.js", "WebSocket", "Java", "PHP", "MySQL", "PostgreSQL"],
        },
        {
          index: "04",
          label: "LLM & AI Fluency",
          items: ["ChatGPT", "Claude", "Kimi", "GLM", "Prompt Design", "Verifikasi Output"],
        },
      ],
      experienceEyebrow: "04 // PENGALAMAN & MENGAJAR",
      experienceTitleStart: "BELAJAR, MENGAJAR,",
      experienceTitleItalic: "berulang.",
      experienceIntro:
        "Mengajar mempertajam cara saya menyederhanakan konsep teknis rumit sekaligus mendampingi rekan dengan ritme belajar yang beragam.",
      experience: [
        {
          period: "APR — SEP 2024",
          org: "Lembaga Pengembangan Komputer · Universitas Gunadarma",
          role: "Instruktur Praktikum Java",
          description:
            "Mengajar dasar-dasar Java melalui 10 modul terstruktur dan membimbing 18 mahasiswa menyelesaikan proyek praktikum tepat waktu.",
          metric: "18",
          metricLabel: "peserta dibimbing",
        },
        {
          period: "SEP 2023 — SEP 2024",
          org: "Lembaga Pengembangan Komputer · Universitas Gunadarma",
          role: "Asisten Laboratorium",
          description:
            "Mendampingi 30–40 mahasiswa per sesi dalam kelas praktikum Basis Data, Java, dan Pemrograman Web.",
          metric: "30–40",
          metricLabel: "mahasiswa / sesi",
        },
      ],
    },
    archive: {
      eyebrow: "05 // ARSIP · LEMARI SERTIFIKASI",
      titleStart: "BUKTI",
      titleItalic: "progres nyata.",
      intro:
        "Pembelajaran terverifikasi dalam penguasaan LLM, pemecahan masalah kompetitif, dan pengembangan backend. Klik kartu mana pun untuk inspeksi detail.",
      inspectLabel: "Inspeksi",
      openOriginal: "Buka gambar penuh",
      openPdf: "Buka sertifikat PDF",
      closeModal: "Tutup inspektor",
      credentials: [
        {
          id: "ai-fluency",
          year: "2026",
          title: "AI Fluency for Builders",
          issuer: "Claude Academy · Anthropic · Sep 2026",
          tag: "KURSUS LLM TERVERIFIKASI",
          summary:
            "Alur kerja AI builder terapan meliputi prompting terstruktur, delegasi tugas, disiplin evaluasi, dan integrasi LLM modern secara aman.",
          image: "/claude-ai-fluency-builders-2026.png",
          file: "/claude-ai-fluency-builders-2026.png",
          isPdf: false,
        },
        {
          id: "claude-101",
          year: "2026",
          title: "Claude 101",
          issuer: "Claude Academy · Anthropic · Sep 2026",
          tag: "KURSUS LLM TERVERIFIKASI",
          summary:
            "Fondasi kolaborasi efektif bersama Claude untuk penalaran, penulisan dokumentasi teknis, debugging, dan analisis iteratif.",
          image: "/claude-101-course-2026.png",
          file: "/claude-101-course-2026.png",
          isPdf: false,
        },
        {
          id: "codefest",
          year: "2023",
          title: "Juara 2 — Codefest 01",
          issuer: "Gunadarma I/O · 2023",
          tag: "PRESTASI KOMPETISI",
          summary:
            "Meraih posisi Juara 2 pada ajang Codefest 01 dengan ketajaman algoritma dan eksekusi tim di bawah batas waktu.",
          image: "/cert-codefest.png",
          file: "/codefest-2023.pdf",
          isPdf: true,
        },
        {
          id: "competitive",
          year: "2023",
          title: "Competitive Programming",
          issuer: "Gunadarma I/O · 360 menit",
          tag: "KELAS TEKNIS",
          summary:
            "Pelatihan intensif pemecahan masalah algoritmik mencakup analisis kompleksitas, struktur data, dan pengujian kasus batas.",
          image: "/cert-competitive.png",
          file: "/competitive-programming.pdf",
          isPdf: true,
        },
        {
          id: "backend",
          year: "2023",
          title: "Back End Weekly Class",
          issuer: "Gunadarma I/O · 450 menit",
          tag: "KELAS TEKNIS",
          summary:
            "Seri praktik arsitektur backend mencakup REST API, perancangan basis data, dan pola pengembangan sisi server.",
          image: "/cert-backend.png",
          file: "/backend-weekly-class.pdf",
          isPdf: true,
        },
      ],
    },
    offGrid: {
      eyebrow: "06 // OFF THE GRID · DI BALIK LAYAR",
      titleLine1: "TEKNOLOGI ADALAH CARA SAYA MEMBANGUN.",
      titleItalic: "Rasa ingin tahu adalah alasannya.",
      body: "Beranjak sejenak dari layar menjaga perspektif tetap tajam. Menjelajahi kota baru, arsitektur, dan budaya melatih kebiasaan yang sama dalam rekayasa: mengamati lebih dekat, mengajukan pertanyaan lebih tepat, dan menangkap detail yang sering terlewat.",
      photos: [
        {
          id: "kyoto",
          title: "Gerbang Torii Fushimi Inari",
          location: "KYOTO, JEPANG",
          coords: "34.9671° N · 135.7727° E",
          note: "Ritme, repetisi, dan geometri merah-vermilion.",
          image: "/mufli-beyond.jpg",
          alt: "Mufli berdiri di dalam deretan gerbang torii merah di Kuil Fushimi Inari, Kyoto, Jepang",
          ratio: "hero",
        },
        {
          id: "shibuya",
          title: "Persimpangan Shibuya",
          location: "TOKYO, JEPANG",
          coords: "35.6595° N · 139.7004° E",
          note: "Sistem kota berdensitas tinggi yang bergerak selaras.",
          image: "/mufli-shibuya-v2.webp",
          alt: "Mufli berjaket biru di Persimpangan Shibuya, Tokyo di bawah langit cerah",
          ratio: "tall",
        },
        {
          id: "street",
          title: "Sudut Jalan Urban",
          location: "JALANAN JEPANG",
          coords: "35.6762° N · 139.6503° E",
          note: "Ketenangan dan gerak cepat berdampingan.",
          image: "/mufli-street-car-v2.jpeg",
          alt: "Mufli di trotoar jalanan kota Jepang yang tenang dengan mobil melintas",
          ratio: "wide",
        },
      ],
    },
    footer: {
      eyebrow: "07 // SINYAL & KONTAK",
      headlineLine1: "MARI BANGUN HAL",
      headlineItalic: "berikutnya.",
      copyEmail: "Salin email",
      copiedEmail: "Tersalin ke clipboard",
      whatsappLabel: "WHATSAPP",
      linkedinLabel: "LINKEDIN",
      linkedinAction: "Terhubung secara profesional",
      githubLabel: "GITHUB",
      githubAction: "@LytroPlay",
      availability: "TERSEDIA UNTUK MAGANG · AI / ML / SOFTWARE ENGINEERING",
      builtIn: "DIRANCANG DI JAKARTA SELATAN · © 2026 MUFLI AGNAL",
      backToTop: "KEMBALI KE ATAS",
      localClockPrefix: "WIB",
    },
  },
};
