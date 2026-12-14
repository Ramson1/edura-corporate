const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_EDURA_WHATSAPP || "2349024787192";

export const SITE = {
  name: "Edura",
  company: "Black-Box Tech",
  tagline: "A Smarter Education Era.",
  email: "onyevid@gmail.com",
  phone: "+234 902 478 7192",
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: "+234 902 478 7192",
  url: "https://edura.us.ci",
};

export const NAV_LINKS = [
  { href: "/solutions", label: "Solutions" },
  { href: "/benefits", label: "Benefits" },
  { href: "/platform", label: "Platform" },
  { href: "/demo-apps", label: "Demos" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function whatsappUrl(message) {
  const text = encodeURIComponent(message || "Hello Edura, I would like to speak with your team.");
  return `https://wa.me/${SITE.whatsappNumber}?text=${text}`;
}

export function mailtoUrl(subject, body) {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject || "Edura enquiry")}&body=${encodeURIComponent(body || "")}`;
}

export function initialDemoMessage() {
  return "Hello Edura, I would like to request a demo for my school.";
}

export function demoAccessUrl(portal = "the Edura demo") {
  return whatsappUrl(
    `Hello Edura, I would like demo test accounts to explore ${portal}. Please create a temporary test account for me.`,
  );
}

// Public demo builds are attached to this GitHub release so the corporate site
// can link to direct downloads without shipping large binaries in the repo.
export const DEMO_RELEASE_PAGE =
  "https://github.com/Ramson1/edura-corporate/releases/tag/demo-apps-v1";
const DEMO_ASSET_BASE =
  "https://github.com/Ramson1/edura-corporate/releases/download/demo-apps-v1";

export const LIVE_DEMOS = [
  {
    id: "admin",
    title: "Admin Dashboard",
    tag: "School control",
    href: "https://admin.edura.us.ci",
    image: "/screens/admin-dashboard.png",
    alt: "Edura admin dashboard",
    body:
      "Fees, student records, staff, attendance, results, admissions and reporting in one administrative workspace.",
    points: ["Payments and receipts", "Students and staff records", "Attendance and reporting"],
    action: "Open admin portal",
  },
  {
    id: "student",
    title: "Student Portal",
    tag: "Learning and results",
    href: "https://student.edura.us.ci",
    image: "/screens/student-home.png",
    alt: "Edura student portal",
    body:
      "Published results, assignments, notes, attendance and parent fee access in a simple student experience.",
    points: ["Results and grades", "Assignments and notes", "Attendance and fees"],
    action: "Open student portal",
  },
  {
    id: "staff",
    title: "Staff Portal",
    tag: "Teaching workspace",
    href: "https://staff.edura.us.ci",
    image: "/screens/staff-home.png",
    alt: "Edura staff portal",
    body:
      "Class and subject tools for results, lesson plans, E-Notes, assignments and student submissions.",
    points: ["Lesson plans and notes", "Result entry", "Assignments and submissions"],
    action: "Open staff portal",
  },
];

export const DEMO_WEBSITE = {
  title: "Demo School Website",
  href: "https://web.edura.us.ci",
  image: "/screens/school-website.png",
  alt: "Edura demo school website with school branding and admissions",
  body:
    "Every Edura implementation includes a custom school website. This is the demo website your school receives: your identity, programmes, gallery, news, admissions enquiries and portal links.",
  points: [
    "Custom school branding and programmes",
    "Admissions and enquiry forms",
    "Gallery, news and connected portal links",
  ],
};

export const DEMO_DOWNLOADS = [
  {
    id: "inventory",
    title: "Edura Inventory",
    platform: "Windows · Portable",
    version: "v1.0.0",
    size: "89 MB",
    href: `${DEMO_ASSET_BASE}/EDURA-Inventory-Portable-1.0.0.exe`,
    installerHref: `${DEMO_ASSET_BASE}/EDURA-Inventory-Setup-1.0.0.exe`,
    installerLabel: "Installer (96 MB)",
    icon: "inventory",
    body:
      "Track stock, restocking, student issues and paid resource collections. Run it from a folder or flash drive.",
    action: "Download portable",
    note: "Windows 10/11 · no installation required",
  },
  {
    id: "cbt",
    title: "Edura Offline CBT",
    platform: "Windows · Portable",
    version: "v1.0.4",
    size: "109 MB",
    href: `${DEMO_ASSET_BASE}/EDURA-Offline-CBT-Portable-1.0.4.exe`,
    installerHref: `${DEMO_ASSET_BASE}/EDURA-Offline-CBT-Setup-1.0.4.exe`,
    installerLabel: "Installer (109 MB)",
    icon: "cbt",
    body:
      "Download papers and students while online, run the exam room without internet, then sync results later.",
    action: "Download portable",
    note: "Windows 10/11 · no installation required",
  },
  {
    id: "attendance",
    title: "Edura Attendance",
    platform: "Android · APK",
    version: "v1.0.0",
    size: "94 MB",
    href: `${DEMO_ASSET_BASE}/EDURA-Attendance-1.0.0.apk`,
    secondaryHref:
      "https://expo.dev/accounts/black-box01/projects/edura-attendance-app/builds/feace32a-afdb-490d-8d82-ca3f0bc04109",
    secondaryLabel: "Expo build page",
    icon: "attendance",
    body:
      "QR check-in and check-out for students and staff, with manual attendance and an offline queue.",
    action: "Download APK",
    note: "Android phone · allow install from this source",
  },
];

export const SOLUTION_CATEGORIES = [
  {
    id: "finance",
    label: "Finance & fees",
    kicker: "Financial control",
    title: "Know what has been paid. Know what is outstanding.",
    body:
      "Replace scattered payment records with a central view of fees, receipts, outstanding balances, parent payments and termly fee structures.",
    points: [
      "Record single and bulk payments",
      "Generate receipts and payment reports",
      "Let parents view and pay fees online",
      "Track outstanding balances by class, term and session",
    ],
    benefit: "Better cash-flow visibility and fewer payment leakages.",
  },
  {
    id: "cbt",
    label: "CBT & exams",
    kicker: "Examination management",
    title: "Run examinations without drowning in paper.",
    body:
      "Create objective, completion and essay papers, then run them online or fully offline. Results are graded and passed back into the academic record.",
    points: [
      "Objective, completion and essay papers",
      "Timers, auto-save and attempt recovery",
      "Offline exam delivery for unreliable internet",
      "Automatic grading and result integration",
    ],
    benefit: "Lower printing and examination administration costs.",
  },
  {
    id: "attendance",
    label: "Attendance",
    kicker: "Daily operations",
    title: "Attendance that is fast, visible and accountable.",
    body:
      "Record student and staff check-in and check-out with QR ID cards or manual entry, then give the right people the right view.",
    points: [
      "QR and manual sign-in / sign-out",
      "Student and staff attendance registers",
      "Class and term attendance summaries",
      "Records available in staff and student portals",
    ],
    benefit: "Less time spent on registers and better daily oversight.",
  },
  {
    id: "inventory",
    label: "Inventory",
    kicker: "Resource accountability",
    title: "Every uniform, textbook and resource accounted for.",
    body:
      "Track stock, restocking, issues to students and paid-but-uncollected resources, with a permanent staff audit trail behind every movement.",
    points: [
      "Stock catalogue and reorder levels",
      "Restock and issue records",
      "Paid resource collections",
      "Offline desktop inventory with online sync",
    ],
    benefit: "Reduce unaccounted resources and avoidable purchases.",
  },
  {
    id: "academics",
    label: "Academics",
    kicker: "Teaching & learning",
    title: "Give teachers one place to teach and record.",
    body:
      "Staff manage lesson plans, notes, assignments, results and submissions from a scoped portal that respects class and subject assignments.",
    points: [
      "Result entry and class review",
      "Lesson plans, E-Notes and assignments",
      "Assignment submissions and review",
      "Role-scoped teacher workspaces",
    ],
    benefit: "Higher staff productivity and cleaner academic records.",
  },
  {
    id: "administration",
    label: "Administration",
    kicker: "School control",
    title: "One operating system for the whole school.",
    body:
      "Student records, staff accounts, admissions, attendance, sessions, access control and reporting share one connected operational backbone.",
    points: [
      "Student and staff records",
      "Admissions and enquiry follow-up",
      "Role-based access and audit logs",
      "Session rollover and reporting tools",
    ],
    benefit: "Less administrative complexity and stronger institutional control.",
  },
  {
    id: "parents",
    label: "Parent engagement",
    kicker: "School-to-home",
    title: "Keep parents close without adding office work.",
    body:
      "Parents get a simple portal for fees, payment history, results, attendance, assignments, notes, announcements and messages.",
    points: [
      "Online fee payments",
      "Payment and attendance history",
      "Published results and learning materials",
      "Direct conversations with school contacts",
    ],
    benefit: "Fewer repetitive enquiries and a better parent experience.",
  },
  {
    id: "website",
    label: "School website",
    kicker: "Digital presence",
    title: "A free school website that works as an admissions engine.",
    body:
      "Every implementation includes a custom school website with the school's identity, programmes, gallery, news, admissions enquiries and public CBT.",
    points: [
      "Custom school branding and content",
      "Admissions and enquiry forms",
      "Gallery, news and school information",
      "Public CBT and portal links",
    ],
    benefit: "A more credible digital presence and a new admissions channel.",
  },
];

export const PLATFORM_APPS = [
  {
    title: "Admin dashboard",
    tag: "School control",
    body: "Payments, students, staff, results, admissions, attendance, CBT, inventory and reporting in one administrative workspace.",
    icon: "dashboard",
  },
  {
    title: "Student portal",
    tag: "Learning & results",
    body: "Published results, attendance, assignments, notes, lesson plans, announcements, messages and parent payment access.",
    icon: "student",
  },
  {
    title: "Staff portal",
    tag: "Teaching workspace",
    body: "Scoped class and subject tools for results, CBT questions, lesson plans, notes, assignments and submissions.",
    icon: "staff",
  },
  {
    title: "Attendance",
    tag: "Daily register",
    body: "QR and manual attendance for students and staff, with live daily views and term reporting.",
    icon: "attendance",
  },
  {
    title: "Offline CBT",
    tag: "Exam room",
    body: "Download papers and students, run encrypted offline exams, then sync results when connectivity returns.",
    icon: "cbt",
  },
  {
    title: "Inventory",
    tag: "Resources",
    body: "Stock, restocking, student issues and paid resource collections, available even when the internet is not.",
    icon: "inventory",
  },
];

export const PROBLEMS = [
  {
    title: "Printing eats into budgets",
    body: "Examination papers, result sheets and daily forms create recurring printing costs.",
    impact: "Recurring expense",
  },
  {
    title: "Payments live in too many places",
    body: "Paper receipts, notebooks and spreadsheets make it hard to see what is paid and what is owing.",
    impact: "Revenue leakage",
  },
  {
    title: "Resources disappear quietly",
    body: "Uniforms, textbooks and materials can leave the store without a reliable trail.",
    impact: "Inventory loss",
  },
  {
    title: "Manual records consume staff time",
    body: "Attendance, admissions, results and reports are rebuilt by hand every term.",
    impact: "Wasted hours",
  },
  {
    title: "Parents feel disconnected",
    body: "Every fee question or result enquiry becomes another visit or phone call to the office.",
    impact: "Service friction",
  },
  {
    title: "Owners lack a live view",
    body: "Without connected records, management decisions rely on delayed or incomplete information.",
    impact: "Weak oversight",
  },
];

export const FINANCIAL_OUTCOMES = [
  {
    title: "More admissions enquiries",
    body: "A free, professional school website turns your digital presence into an admissions channel.",
    metric: "Growth",
  },
  {
    title: "Faster fee collection",
    body: "Parents pay online and see their history; the school sees paid, pending and outstanding amounts.",
    metric: "Cash flow",
  },
  {
    title: "More accountable resource sales",
    body: "Uniform, textbook and material payments move from payment to collection with an audit trail.",
    metric: "Margin",
  },
  {
    title: "Lower exam and printing costs",
    body: "Online and offline CBT reduce dependence on printed examination materials.",
    metric: "Savings",
  },
];

export const ROLES = [
  {
    title: "School owners & administrators",
    body: "A live view of money, people, academics and operations — without chasing multiple departments.",
    icon: "owner",
  },
  {
    title: "Teachers & staff",
    body: "One scoped workspace for results, lesson plans, notes, assignments and communication.",
    icon: "teacher",
  },
  {
    title: "Parents",
    body: "Fees, payment history, attendance, results, learning materials and direct communication.",
    icon: "parent",
  },
  {
    title: "Students",
    body: "Published results, assignments, attendance, notes, lesson plans and announcements.",
    icon: "student",
  },
];

export const TRUST_POINTS = [
  "Role-based access",
  "Audit trails",
  "Centralized records",
  "Online and offline operation",
  "Secure account access",
  "Built for real school workflows",
];

export const FAQS = [
  {
    category: "Pricing & implementation",
    items: [
      {
        q: "Does Edura charge a monthly subscription?",
        a: "Edura is positioned around a one-time implementation fee based on the school's size, customization and integration requirements. Unlike conventional software subscription models, there is no recurring software licensing fee. Any support, production or optional service terms should be agreed during onboarding.",
      },
      {
        q: "Is a school website really included free?",
        a: "Yes. Every Edura implementation includes a free custom school website with the school's branding, programmes, gallery, news, admissions enquiries and portal links. The website is part of the implementation, not a separate subscription.",
      },
      {
        q: "Are ID cards and scratch cards included?",
        a: "Student and staff ID card production and result scratch cards are service-based items. Their production terms and any applicable charges are explained during onboarding.",
      },
    ],
  },
  {
    category: "Platform",
    items: [
      {
        q: "Can we use only some of the modules?",
        a: "Module selection depends on the school's implementation scope. We assess the school's needs and agree the rollout during onboarding.",
      },
      {
        q: "Does Edura work without internet?",
        a: "Two important parts do. The offline CBT app can download papers and students, run an exam room locally and queue results for upload. The inventory desktop app also works locally and syncs stock movements when online.",
      },
      {
        q: "Can parents see results and payments?",
        a: "Yes. Published results and fee payment access are part of the student and parent portal, subject to the school's settings and payment configuration.",
      },
      {
        q: "Does Edura support multiple sessions and terms?",
        a: "Yes. The platform is built around academic sessions and terms, including session rollover, result archiving and term-level reporting.",
      },
    ],
  },
  {
    category: "Data & access",
    items: [
      {
        q: "Can different staff have different permissions?",
        a: "Yes. Role-based access separates administrators, teachers, secretaries, store keepers and other staff scopes.",
      },
      {
        q: "Can an existing school be onboarded?",
        a: "Yes. Implementation includes assessment, configuration, data collection and the agreed upload of student and staff records.",
      },
      {
        q: "How is sensitive school information handled?",
        a: "Edura uses account authentication, role-based access and audit trails. Data-handling, backup and privacy arrangements should be confirmed in the school's implementation and service agreement.",
      },
    ],
  },
  {
    category: "Getting started",
    items: [
      {
        q: "How do we request a demo?",
        a: "Use the demo form on this website. It prepares a WhatsApp message with your school details so the Edura team can follow up personally.",
      },
      {
        q: "How long does implementation take?",
        a: "It depends on school size, scope, customization and data readiness. The implementation process starts with a school assessment and is agreed before onboarding.",
      },
    ],
  },
];

export const IMPLEMENTATION_STEPS = [
  {
    title: "Request a demonstration",
    body: "Tell us about your school. We prepare a walkthrough around your current operations.",
  },
  {
    title: "School assessment",
    body: "We map your size, structure, modules, existing records and customization needs.",
  },
  {
    title: "Configuration & onboarding",
    body: "We configure the platform, upload agreed records, set up your website and user accounts.",
  },
  {
    title: "Go live",
    body: "Your team begins using Edura with the agreed onboarding and implementation support.",
  },
];
