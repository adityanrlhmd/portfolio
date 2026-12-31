import type { Resume } from './resume/schema';

// Aditya's own data: the Experience section, the hero's CV, and both tools' "Fill with Aditya's data".
// location and description only show up on the resume, which stays in English.
export const EXPERIENCES = [
  {
    id: 'govtech-procurement',
    company: 'GovTech Procurement',
    role: 'Software Engineer - Frontend',
    duration: { en: 'Jul 2026 - Present', id: 'Jul 2026 - Sekarang' },
    location: 'Jakarta, Indonesia (Hybrid)',
    description:
      'Government e-procurement platform for a national procurement agency.',
    jobdesc: {
      en: [
        'Built the foundation of a new order app in a large Next.js, React, and TypeScript monorepo (Turborepo) and migrated 5 flows from the legacy app, so they share one layout, error boundaries, and error reporting.',
        'Halved data requests on the order detail page (2 to 1 per load) by moving duplicate fetching from SSR to the client, a change that also removed server-side backend calls on 8 order pages.',
        'Virtualized long lists to keep pages fast with large data sets.',
        'Own a document change flow end to end, from scoping with PMs and backend to release, so users can preview changes before and after and get a generated letter.',
        'Ship risky changes behind Unleash feature flags so they can be turned off without a redeploy, and remove each flag once it is stable (4 retired so far).',
        'Replaced prop drilling of a large order object with narrowly typed props across 36 files, so each component only receives the data it needs.',
        'Moved 4 list pages to one typed URL-state pattern (nuqs) with shared hooks, giving the next engineer a single pattern to follow.',
        'Built server-side PDF endpoints with Next.js route handlers and React PDF that merge uploaded attachments into one print-ready letter, with tests for each route.',
        'Write Vitest tests to catch regressions before release (86 test files so far), and review PRs for code and business logic.',
      ],
      id: [
        'Bangun fondasi aplikasi pesanan yang baru di monorepo Next.js, React, dan TypeScript yang besar (Turborepo), lalu pindahin 5 alur dari aplikasi lama biar semuanya pakai layout, error boundary, dan error reporting yang sama.',
        'Pangkas request data di halaman detail pesanan jadi setengahnya (dari 2 ke 1 per load) dengan mindahin fetch yang dobel dari SSR ke client, sekaligus ngilangin panggilan backend dari server di 8 halaman pesanan.',
        'Virtualisasi list panjang biar halaman tetap cepat walau datanya banyak.',
        'Pegang alur perubahan dokumen dari ujung ke ujung, mulai dari bahas scope sama PM dan backend sampai rilis, jadi user bisa lihat preview sebelum/sesudah dan dapat surat yang di-generate.',
        'Rilis perubahan berisiko di balik feature flag Unleash biar bisa dimatiin tanpa deploy ulang, lalu hapus tiap flag setelah stabil (sejauh ini udah 4).',
        'Ganti prop drilling objek pesanan yang gede jadi props yang typed dan sempit di 36 file, jadi tiap komponen cuma nerima data yang dibutuhin.',
        'Satuin 4 halaman list ke satu pola URL state yang typed (nuqs) pakai hook bersama, jadi engineer berikutnya cukup ngikutin satu pola.',
        'Bangun endpoint PDF server-side pakai route handler Next.js dan React PDF yang gabungin lampiran upload jadi satu surat siap cetak, plus test buat tiap route.',
        'Nulis test Vitest biar regresi ketahuan sebelum rilis (sejauh ini 86 file test), dan review PR dari sisi kode dan logika bisnis.',
      ],
    },
  },
  {
    id: 'bank-jakarta',
    company: 'Bank Jakarta',
    role: 'Frontend Engineer',
    duration: { en: 'Jun 2026 - Jul 2026', id: 'Jun 2026 - Jul 2026' },
    location: 'Jakarta, Indonesia',
    description: 'Regional bank.',
    jobdesc: {
      en: [
        'Built Branch Delivery System (BDS) modules that let tellers handle cash deposits, withdrawals, and internal/external transfers.',
        "Set up the frontend project from scratch, following the bank's development guidelines.",
        'Designed the state flow that lets a teller run several transactions in a single session.',
        'Turned Figma designs into screens with customized Ant Design components, and used code-splitting to keep pages fast.',
      ],
      id: [
        'Bangun modul Branch Delivery System (BDS) yang dipakai teller buat setor tunai, tarik tunai, dan transfer internal maupun eksternal.',
        'Setup proyek frontend dari nol, ngikutin pedoman development dari bank.',
        'Rancang alur state biar teller bisa jalanin beberapa transaksi dalam satu sesi.',
        'Ubah desain Figma jadi layar pakai komponen Ant Design yang dikustom, plus code-splitting biar halamannya tetap cepat.',
      ],
    },
  },
  {
    id: 'edot',
    company: 'eDOT (PT Elektronik Distribusi Otomatisasi Terkemuka)',
    role: 'Frontend Engineer',
    duration: { en: 'Jan 2024 - May 2026', id: 'Jan 2024 - Mei 2026' },
    location: 'Bandung, Indonesia (Remote)',
    description: 'Technology and marketing solutions company.',
    jobdesc: {
      en: [
        'Helped design and build a micro frontend platform with Next.js Multi-Zones and Turborepo, so teams could deploy 11 business apps (sales, finance, HR, inventory, and more) independently behind a single domain.',
        'Pushed for server-side rendering and a shared shadcn/ui component package across apps, keeping pages fast and consistent.',
        'Pushed for one URL per flow, so users could share or refresh a page without losing state.',
        'Built the document management system, with file versioning and smooth rendering of large data sets, and real-time chat.',
        'Delivered the company landing page on a headless CMS, so the SEO team could update content without developers.',
        'Released features behind Firebase Remote Config flags, so new menus and flows could be turned on or off without a redeploy.',
        'Applied code-splitting and lazy loading to keep apps fast, and wrote unit and integration tests.',
        'Mentored new engineers on the codebase and platform conventions, helping them get up to speed.',
      ],
      id: [
        'Ikut rancang dan bangun platform micro frontend pakai Next.js Multi-Zones dan Turborepo, jadi tiap tim bisa deploy 11 aplikasi bisnis (sales, finance, HR, inventory, dan lainnya) sendiri-sendiri di bawah satu domain.',
        'Dorong pemakaian server-side rendering dan package komponen shadcn/ui bersama di semua aplikasi, biar halaman cepat dan tampilannya konsisten.',
        'Dorong pola satu URL buat tiap alur, jadi halaman bisa di-share atau di-refresh tanpa kehilangan state.',
        'Bangun sistem manajemen dokumen, lengkap dengan versioning file dan render data besar yang tetap mulus, plus chat real-time.',
        'Rilis landing page perusahaan di atas headless CMS, jadi tim SEO bisa update konten tanpa nunggu developer.',
        'Rilis fitur di balik flag Firebase Remote Config, jadi menu dan alur baru bisa dinyalain atau dimatiin tanpa deploy ulang.',
        'Pakai code-splitting dan lazy loading biar aplikasi tetap cepat, plus nulis unit test dan integration test.',
        'Mentoring engineer baru soal codebase dan konvensi platform biar mereka cepat nyambung.',
      ],
    },
  },
  {
    id: 'kodx',
    company: 'KodX',
    role: 'Software Engineer',
    duration: { en: 'Apr 2023 - Dec 2023', id: 'Apr 2023 - Des 2023' },
    location: 'Jakarta, Indonesia (Remote)',
    description: 'Software house building web and mobile apps.',
    jobdesc: {
      en: [
        'Built web and mobile interfaces with React, Next.js, Vue.js, React Native, and Tailwind CSS, with animations in Framer Motion.',
        'Shipped cross-platform apps with React Native (Expo) and native iOS apps with Swift and SwiftUI.',
        'Developed Node.js services and used Supabase for data storage, real-time updates, and authentication.',
        'Improved performance through caching and fewer redundant network requests.',
      ],
      id: [
        'Bangun tampilan web dan mobile pakai React, Next.js, Vue.js, React Native, dan Tailwind CSS, dengan animasi dari Framer Motion.',
        'Rilis aplikasi lintas platform pakai React Native (Expo) dan aplikasi iOS native pakai Swift dan SwiftUI.',
        'Develop service Node.js dan pakai Supabase buat simpan data, update real-time, dan autentikasi.',
        'Naikin performa lewat caching dan ngurangin request jaringan yang dobel.',
      ],
    },
  },
  {
    id: 'leslar',
    company: 'LESLAR Metaverse',
    role: 'Frontend Engineer',
    duration: { en: 'Aug 2022 - Mar 2023', id: 'Agu 2022 - Mar 2023' },
    location: 'Jakarta, Indonesia',
    description: 'Blockchain company.',
    jobdesc: {
      en: [
        'Built web and mobile UIs with React, Next.js, and React Native (Expo), working closely with designers on consistency.',
        'Integrated Moralis for blockchain interactions and dApp features.',
        'Designed GraphQL schemas, queries, and mutations backed by Node.js services.',
      ],
      id: [
        'Bangun tampilan web dan mobile pakai React, Next.js, dan React Native (Expo), kerja dekat sama desainer biar UI-nya tetap konsisten.',
        'Integrasi Moralis buat interaksi blockchain dan fitur dApp.',
        'Rancang schema, query, dan mutation GraphQL yang jalan di atas service Node.js.',
      ],
    },
  },
  {
    id: 'trees-studio',
    company: 'Trees Studio',
    role: 'Web Developer',
    duration: { en: 'Sep 2021 - Aug 2022', id: 'Sep 2021 - Agu 2022' },
    location: 'Sukabumi, Indonesia',
    description: 'Web development studio.',
    jobdesc: {
      en: [
        'Delivered full-stack website projects with React and Next.js as part of a cross-functional team.',
        'Collaborated with designers and engineers from design handoff to release.',
      ],
      id: [
        'Ngerjain proyek website full-stack pakai React dan Next.js bareng tim lintas fungsi.',
        'Kolaborasi sama desainer dan engineer dari handoff desain sampai rilis.',
      ],
    },
  },
  {
    id: 'omindtech',
    company: 'OmindTech',
    role: 'Frontend Engineer (Internship)',
    duration: { en: 'Apr 2021 - Nov 2021', id: 'Apr 2021 - Nov 2021' },
    location: 'Depok, Indonesia',
    description: 'Software house and IT consultant.',
    jobdesc: {
      en: [
        "Designed and built the agency's company profile landing page.",
        'Developed mobile-first, responsive layouts with Vue.js, Bootstrap, and Sass.',
      ],
      id: [
        'Rancang dan bangun landing page company profile milik agensi.',
        'Develop layout responsif yang mobile-first pakai Vue.js, Bootstrap, dan Sass.',
      ],
    },
  },
];

export const ADITYA_RESUME: Resume = {
  name: 'Aditya Nurul Hamda',
  phone: '+62 859 6108 2180',
  email: 'aditya.nrlhamda@gmail.com',
  location: 'West Java, Indonesia (Open to Remote/Relocation)',
  links: 'linkedin.com/in/adityanurulhamda\nadityahamda.vercel.app',
  summary:
    'Software Engineer focused on web and mobile, with 5+ years shipping products in government procurement, core banking, and enterprise platforms. Works across React, Next.js, Vue.js, Angular, and React Native, with a strong focus on frontend architecture (monorepos, micro frontends, feature-flagged releases) and performance optimization (data fetching, list virtualization, code-splitting). Picks up new stacks quickly and keeps large codebases maintainable for the next engineer.',
  photo: '',
  skills: [
    'Languages: TypeScript, JavaScript (ES6+), Swift, HTML, CSS.',
    'Frontend Architecture: Monorepo (Turborepo), Micro Frontends (Next.js Multi-Zones), Shared Component Packages, Feature Flags (Unleash, Firebase Remote Config).',
    'Performance: SSR & Client-Side Fetching, Request Deduplication, Caching, List Virtualization, Code-Splitting, Lazy Loading.',
    'Web: React, Next.js, Vue.js, Angular, Tailwind CSS, Ant Design, Framer Motion.',
    'Mobile: React Native (Expo), SwiftUI.',
    'Backend & APIs: Node.js, Next.js Route Handlers, GraphQL, REST API, Supabase.',
    'Data & State: TanStack Query, Apollo Client, Redux, Zustand, Zod.',
    'Testing: Vitest, Unit & Integration Testing.',
    'Tools: Git, React PDF, Moralis, AI-Assisted Development.',
  ].join('\n'),
  achievements:
    'Front End JavaScript – Studi Independen Bersertifikat Kampus Merdeka, Binar Academy (2022)',
  experiences: EXPERIENCES.map(exp => ({
    company: exp.company,
    location: exp.location,
    duration: exp.duration.en,
    role: exp.role,
    description: exp.description,
    bullets: exp.jobdesc.en.join('\n'),
  })),
  educations: [
    {
      school: 'Universitas Nusa Putra',
      location: 'Sukabumi, Indonesia',
      duration: 'Aug 2018 - Sep 2022',
      degree: 'Bachelor of Computer Science',
    },
  ],
};
