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
        'Set up the foundation of a new order app in a large Next.js, React, and TypeScript monorepo (Turborepo): layout, providers, error boundaries, and error reporting, then moved 5 flows into it from the legacy app, including contract approval, payment schemes, work progress, and chat.',
        'Own the contract amendment flow end to end, from scoping with PMs and backend to release: installment changes, additional clauses, before/after previews, and the generated amendment letter.',
        'Ship risky changes behind Unleash feature flags, and clean each flag up once it has been stable in production for 2-4 weeks or the business no longer needs it (4 retired flags removed so far).',
        'Refactor shared code so the next engineer can work faster: replaced prop drilling of a large order object with narrowly typed props across 36 files, and moved 4 list pages to one typed URL-state pattern (nuqs) with shared hooks.',
        'Cut server load and kept pages fast: moved duplicate data fetching on 8 order pages from SSR to the client (no backend call from the server per visit, 1 call per load instead of 2 on order detail), virtualized long lists, and kept raw backend errors out of user-facing messages.',
        'Build server-side PDF endpoints (Next.js route handlers, sync and async via a render worker) with React PDF, including merging uploaded attachments into one print-ready letter, with tests for each route.',
        'Wrote ~4,200 lines of Vitest tests across 86 test files, review PRs for code and business logic, and write PR descriptions that record behavior changes and trade-offs.',
      ],
      id: [
        'Siapin fondasi aplikasi pesanan yang baru di monorepo Next.js, React, dan TypeScript yang besar (Turborepo): layout, provider, error boundary, dan error reporting, lalu pindahin 5 alur ke sana dari aplikasi lama, termasuk persetujuan kontrak, skema pembayaran, progres pekerjaan, dan chat.',
        'Pegang alur perubahan kontrak dari ujung ke ujung, mulai dari bahas scope sama PM dan backend sampai rilis: perubahan pembayaran bertahap, klausul tambahan, preview sebelum/sesudah, dan surat perubahan kontrak yang di-generate.',
        'Rilis perubahan berisiko di balik feature flag Unleash, lalu bersihin tiap flag setelah stabil di production 2-4 minggu atau udah nggak dibutuhin bisnis (sejauh ini 4 flag pensiun udah dihapus).',
        'Refactor kode bersama biar engineer berikutnya bisa kerja lebih cepat: ganti prop drilling objek pesanan yang gede jadi props yang typed dan sempit di 36 file, dan satuin 4 halaman list ke satu pola URL state yang typed (nuqs) pakai hook bersama.',
        'Turunin beban server dan jaga halaman tetap cepat: pindahin fetch data yang dobel di 8 halaman pesanan dari SSR ke client (server nggak lagi manggil backend tiap kunjungan, detail pesanan cuma 1 call per load, bukan 2), virtualisasi list panjang, dan jaga error mentah dari backend biar nggak muncul ke user.',
        'Bangun endpoint PDF server-side (route handler Next.js, sync maupun async pakai render worker) pakai React PDF, termasuk gabungin lampiran yang di-upload jadi satu surat siap cetak, plus test buat tiap route.',
        'Nulis ~4.200 baris test Vitest di 86 file test, review PR dari sisi kode dan logika bisnis, dan nulis deskripsi PR yang nyatet perubahan perilaku dan trade-off-nya.',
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
        'Helped design and build a micro frontend platform on Next.js Multi-Zones: 11 business apps (sales, finance, HR, inventory, and more) in one Turborepo monorepo, each deployed on its own behind a single domain, so each team could ship independently.',
        'Pushed for server-side rendering and a shared shadcn/ui component package across apps, plus one URL per flow, so pages load fast, look consistent, and can be linked and refreshed without losing state.',
        'Built the document management system (file handling, versioning, smooth rendering of large data sets) and real-time chat.',
        'Delivered the company landing page on a headless CMS, so the SEO team could update content without developers.',
        'Released features behind Firebase Remote Config flags, so new menus and flows could be turned on or off without a redeploy.',
        'Wrote unit and integration tests, and used code-splitting and lazy loading to keep apps fast.',
        'Mentored new engineers on the codebase and the platform conventions.',
      ],
      id: [
        'Ikut rancang dan bangun platform micro frontend di atas Next.js Multi-Zones: 11 aplikasi bisnis (sales, finance, HR, inventory, dan lainnya) dalam satu monorepo Turborepo, masing-masing deploy sendiri di bawah satu domain, jadi tiap tim bisa rilis bagiannya sendiri-sendiri.',
        'Dorong pemakaian server-side rendering dan package komponen shadcn/ui bersama di semua aplikasi, plus satu URL buat tiap alur, biar halaman cepat, tampilannya konsisten, dan bisa di-share atau di-refresh tanpa kehilangan state.',
        'Develop sistem manajemen dokumen (file handling, versioning, render data besar yang tetap mulus) dan chat real-time.',
        'Rilis landing page perusahaan di atas headless CMS, jadi tim SEO bisa update konten tanpa nunggu developer.',
        'Rilis fitur di balik flag Firebase Remote Config, jadi menu dan alur baru bisa dinyalain atau dimatiin tanpa deploy ulang.',
        'Nulis unit test dan integration test, plus code-splitting dan lazy loading biar aplikasi tetap cepat.',
        'Mentoring engineer baru soal codebase dan konvensi platform.',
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
    description: 'Blockchain and Web3 company.',
    jobdesc: {
      en: [
        'Built web and mobile UIs with React, Next.js, and React Native (Expo), working closely with designers on consistency.',
        'Integrated Moralis and Web3 for blockchain interactions and dApp features.',
        'Designed GraphQL schemas, queries, and mutations backed by Node.js services.',
      ],
      id: [
        'Bangun tampilan web dan mobile pakai React, Next.js, dan React Native (Expo), kerja dekat sama desainer biar UI-nya tetap konsisten.',
        'Integrasi Moralis dan Web3 buat interaksi blockchain dan fitur dApp.',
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
    'Software Engineer focused on web and mobile, with 5+ years shipping products in government procurement, core banking, and enterprise platforms. Works across React, Next.js, Vue.js, Angular, and React Native, with hands-on frontend architecture experience in monorepos, micro frontends, and feature-flagged releases. Picks up new stacks quickly and keeps large codebases maintainable for the next engineer.',
  photo: '',
  skills: [
    'Languages: TypeScript, JavaScript (ES6+), Swift, HTML, CSS.',
    'Web: React, Next.js, Vue.js, Angular, Tailwind CSS, Ant Design, Framer Motion.',
    'Mobile: React Native (Expo), SwiftUI.',
    'Backend & APIs: Node.js, Next.js Route Handlers, GraphQL, REST API, Supabase.',
    'Data & State: TanStack Query, Apollo Client, Redux, Zustand, Zod.',
    'Architecture & Testing: Monorepo (Turborepo), Micro Frontends (Next.js Multi-Zones), SSR, Feature Flags (Unleash, Firebase Remote Config), Vitest, Unit & Integration Testing.',
    'Tools: Git, React PDF, Web3 (Moralis), AI-Assisted Development.',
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
