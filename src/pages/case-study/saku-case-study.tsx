import { RiExternalLinkLine, RiPlayFill } from '@remixicon/react';

import { useRef } from 'react';

import features from '@/assets/projects/saku/features.jpg';
import goals from '@/assets/projects/saku/goals.jpg';
import money from '@/assets/projects/saku/money.jpg';
import poster from '@/assets/projects/saku/promo-poster.jpg';
import sync from '@/assets/projects/saku/sync.jpg';
import themes from '@/assets/projects/saku/themes.jpg';
import web from '@/assets/projects/saku/web.jpg';

import { useLang } from '@/components/language-provider';
import { Button, buttonVariants } from '@/components/ui/button';

import { CASE_STUDY } from '@/lib/config';
import { translations } from '@/lib/i18n';

import { CaseStudyArticle, type CaseStudyCopy } from './case-study-article';

const WEB = 'https://saku-aditt.vercel.app';
// in public/, so the 2.5 MB file stays out of the bundle and loads only on play
const VIDEO = '/videos/saku-promo.mp4';

// every gallery shot is 1600x1000
const shot = (src: string, alt: string) => ({
  src,
  alt,
  width: 1600,
  height: 1000,
});

const T = translations<
  CaseStudyCopy & {
    watch: string;
    open: string;
    android: string;
    stores: string;
    soon: string;
    video: string;
  }
>(
  {
    eyebrow: '⚡︎ Case Study',
    title: 'A family budget that two phones can share',
    lead: 'Saku keeps your money in one place, whether you track it alone or with the whole family, and everyone in a household can record a transaction from their own phone, their laptop or a Telegram chat. It runs on the web, Android and iOS, in Indonesian and English, and costs nothing to run.',
    facts: [
      ['Role', 'Solo: product, design, web, mobile, database'],
      [
        'Stack',
        'Bun workspaces monorepo (web, mobile, shared packages), Next.js 16, Expo (React Native), Supabase (Postgres, Realtime, Storage, Edge Functions), TanStack Query, Zod, NativeWind, Tailwind, Vitest, Jest, Playwright',
      ],
    ],
    sections: [
      {
        title: 'The problem',
        paragraphs: [
          'Our household’s money was spread across two bank accounts, a couple of e-wallets, cash, some gold and a credit card. A shared spreadsheet broke the moment two people edited it from their phones. The apps we tried were either single-person, or they kept the useful parts behind a subscription.',
          'I wanted one place where both of us could record spending as it happens and see the same numbers straight away, on whichever device was in hand.',
        ],
        images: [shot(features, 'Saku’s home, wallet and analysis screens')],
      },
      {
        title: 'One household, everyone’s pockets',
        paragraphs: [
          'Every row belongs to a household, and Postgres row-level security does the access checks, not the app. A wallet can be shared or someone’s own. A transaction can be marked as belonging to one member or to several, so “how much did I spend” and “how much did we spend” both come from the same data.',
          'Joining a household takes an invite link or a QR code. Leaving one takes the wallets that only you own into a personal space, and the shared ones stay with the family. Using Saku alone works the same way: it’s a household of one, and nothing in the app waits for a partner.',
        ],
      },
      {
        title: 'Real time without running a server',
        paragraphs: [
          'When Ani saves an expense on her phone, Budi’s laptop shows it a moment later, with no server of my own in between. A Postgres trigger broadcasts a small `{ table, op, by, via }` message on the household’s Supabase Realtime channel. The phone answers it by refetching only the TanStack Query caches that table feeds, and the web by re-rendering the page on the server.',
          'On the phone, the writer’s own screen doesn’t wait for the round trip either: every change is optimistic, and a failed one rolls back.',
          'The first version skipped messages from the signed-in user, so an expense I saved on my phone didn’t show on my own laptop until I reloaded the page. Now the trigger also adds `via`, the platform that made the write, read from an `x-saku-client` header each app now sends, and an app refreshes when the writer is someone else or used another platform. Two web tabs on the same account **still don’t update each other**, which rarely comes up.',
        ],
        images: [
          shot(sync, 'An expense saved on the phone appearing on the laptop'),
        ],
      },
      {
        title: 'Works with no signal',
        paragraphs: [
          'Saku gets used where the signal is bad: at a shop, on the road. Almost anything you do there waits in an ordered outbox on the phone and goes out by itself once the signal is back: adding, editing or deleting a transaction, correcting a wallet balance, recording a friend paying you back, taking money out of savings, and creating or editing a wallet, debt, savings goal, budget, category or recurring transaction. The app also opens with no signal: it reads the signed-in session from the phone instead of waiting on a token refresh that can’t reach the server.',
          'New records were the easy part. Each one carries an id minted on the phone and is written `on conflict do nothing`, so sending it late, or twice, can never book it twice. Because that id is final from the start, a wallet created offline can take an expense offline straight away, and the outbox sends the wallet first.',
          'Edits were the hard part. If Budi changes “Lunch” offline while Ani changes the same row online, sending Budi’s version later would quietly erase Ani’s. So a queued edit is sent as a compare-and-set on a row version that a Postgres trigger keeps (`updated_at`, `updated_by`). Usually nobody touched the row, and the edit applies without a word. On a real clash, **only the person who was offline is asked**: keep my version, or take Ani’s. Ani is never interrupted about a change she didn’t make.',
          'A balance correction is worked out when it’s sent, not when it’s typed, and it waits behind everything queued before it. That way it still lands on the exact figure the user read off their bank, even if Ani recorded something in that wallet in the meantime.',
        ],
      },
      {
        title: 'Quick to record, quick to find',
        paragraphs: [
          'The more steps an entry takes, the more entries get skipped. So a new transaction opens on your default category, or on the one you’ve used most in the last 60 days, with your other regulars one tap away. A few more things cut the work down:',
        ],
        list: [
          '**Record again.** Once three notes in 60 days start with the same word, like “Kopi”, it becomes a button on the phone’s home screen. Tapping it opens the form filled in like the last one.',
          '**Sums in the amount field.** Splitting a bill is `150000/2`, typed right where the amount goes. The phone shows its own + − × ÷ keys, and only the result is saved.',
          '**Save & add another.** The form stays open and keeps the date, wallet and category, for catching up on a whole day at once.',
          '**Search beyond the note.** Notes are often short or empty, so search also matches the category, the wallet and the exact amount.',
          '**A daily reminder**, if you want one. It stays quiet on days you’ve already recorded something.',
        ],
      },
      {
        title: 'Recording by chat',
        paragraphs: [
          'Opening an app for every coffee is the step people skip. So Saku has a **Telegram bot**: send it `kopi 20rb gopay` and a Rp20,000 coffee is booked from the GoPay wallet. The reply has buttons to change the category or the wallet, or to cancel. On Monday morning it sends a summary of last week: what went out, what came in, how spending compares with the week before, and the three biggest categories.',
          'There’s no AI in it. Fixed rules read the message, so it costs nothing to run. If the amount could mean two things, like a bare `20`, the bot asks “Rp20 or Rp20,000?” instead of guessing. When the message names no category, it looks at how that person filed similar notes before.',
          'It runs as a Supabase Edge Function. Telegram can deliver the same message twice, so every booking is tied to the message’s update id, and a repeat books nothing. An account is linked with a one-time code from Settings that expires after ten minutes, and the bot can only change or cancel **the transactions it booked itself**.',
        ],
      },
      {
        title: 'Money rules live in one place',
        paragraphs: [
          'The web and the phone hold no money rules of their own, so they can’t compute a balance two different ways. Both import one shared TypeScript package with the Zod schemas and row builders for everything they write. Some of the rules in there:',
        ],
        list: [
          '**Credit cards bill by statement cycle.** The bill closes on a cut-off day and is due on another, both clamped for short months. The app separates what the statement still asks for from what was spent after the cut-off, counted on the user’s local day, never in SQL, where `current_date` is UTC and would say yesterday for the first seven hours of every Jakarta day.',
          '**Gold is held in grams.** Its rupiah value follows a daily price snapshot, and each gold wallet can use its own shop’s price.',
          '**History stays true.** A wallet can switch between everyday spending and savings. Each past transaction is judged by what its wallet was on that date, so flipping a wallet doesn’t quietly rewrite last month.',
        ],
        images: [
          shot(money, 'Quick entry and a credit card bill split by statement'),
        ],
      },
      {
        title: 'How much is safe to spend?',
        paragraphs: [
          'A balance alone is misleading, because part of it already belongs to next week’s bills. So the home screen leads with what’s **safe to spend until the end of the month**: your everyday money minus everything still due by then, from recurring bills and planned savings to debts and credit card bills. Income that hasn’t arrived is never counted.',
          'With it comes a **health score from 0 to 100**. An emergency fund is worth 40 points, full at six months of spending. The other 60 are split evenly between how much of your income goes to instalments and how much is left over each month. Income and spending are averaged over the last three full months, leaving out loans and balance corrections, so borrowing money never looks like earning it. With no income to compare against, the app says there isn’t enough data instead of making up a number.',
          'Both figures come from the same shared package as the rules above, so the web and the phone work them out the same way.',
        ],
      },
      {
        title: 'Indonesian and English',
        paragraphs: [
          'The whole app works in both languages, on the web and on the phone, and anyone in the family can pick their own. Both apps render every word from one pair of locale files, and a test fails if a key exists in only one language or only one app renders it.',
        ],
        images: [shot(goals, 'Savings goals on the web and on the phone')],
      },
      {
        title: 'Shipping to a family for free',
        paragraphs: [
          'The app had to stay free, to build and to use: no store fees and no paid push service. So Android installs from the web app. The APK sits at one fixed address, and the download button and QR code on the web always point to it. Most fixes go out over the air with EAS Update, so nobody reinstalls; only a native change needs a new APK. Reminders are local notifications instead of push.',
        ],
      },
      {
        title: 'Make it feel like theirs',
        paragraphs: [
          'There are nine accent colours and nineteen backgrounds, from plain tints to batik, plus your own photo, all defined once in the shared package. In our family, some use a photo, others batik or another background. The accents are in OKLCH and tested for contrast, and the colours that carry meaning for money (income green, expense red) never move. A photo background gets a scrim tested to keep headings at 4.5:1 or better over any picture.',
        ],
        images: [
          shot(themes, 'Dark and light themes with different accent colours'),
          shot(web, 'The web dashboard in the light theme'),
        ],
      },
      {
        title: 'Trade-offs',
        paragraphs: [
          'There’s **no bank import**. Every transaction is entered by hand, which keeps bank credentials out of the app at the cost of some typing.',
          '**The bot only speaks Indonesian**, and it only records income and expenses. Transfers, debts and savings still need the app.',
          'It’s **not in the stores yet**. Android installs as an APK from the web app and the iPhone build is installed locally: fine for a family, but not a public launch.',
          '**Deleting needs a signal.** Deleting a wallet, a debt, a budget or a savings goal still needs a connection, because the server first checks whether it’s still in use, and refusing later, after you’ve moved on, would be worse. Offline, the app says so up front and changes nothing on screen.',
        ],
      },
      {
        title: 'By the numbers',
        paragraphs: [],
        list: [
          'About 1,000 commits since July 2026',
          '69 database migrations',
          '600+ mobile unit tests, plus Vitest suites for the shared package and the web, and a Playwright smoke test for the auth guard',
        ],
      },
      {
        title: 'What’s next',
        paragraphs: ['Some of what I’m exploring, **not promises**:'],
        list: [
          '**Ask your own AI assistant.** Connect Saku to an assistant like Claude and ask “how much did we spend on food this month?”',
          '**Investments.** Mutual funds, stocks and time deposits, next to the wallets and gold already there.',
          '**Scan a receipt** into its line items.',
          '**Play Store and App Store release.**',
        ],
      },
    ],
    watch: 'Watch the video',
    open: 'Open Saku',
    android: 'Android: download the APK from the web app',
    stores: 'Play Store & App Store:',
    soon: 'Coming soon',
    video: 'Saku promo video',
    next: 'Next case study: a resume builder that needs no server',
    back: 'Back to portfolio',
  },
  {
    eyebrow: '⚡︎ Studi Kasus',
    title: 'Anggaran keluarga yang bisa dipakai bareng dari dua HP',
    lead: 'Saku ngumpulin uangmu di satu tempat, mau dicatat sendiri atau bareng satu keluarga, dan tiap anggota rumah tangga bisa nyatet transaksi dari HP, laptop, atau chat Telegram masing-masing. Jalan di web, Android, dan iOS, bisa bahasa Indonesia dan Inggris, dan biaya jalaninnya nol.',
    facts: [
      ['Peran', 'Solo: produk, desain, web, mobile, database'],
      [
        'Stack',
        'Bun workspaces monorepo (web, mobile, shared packages), Next.js 16, Expo (React Native), Supabase (Postgres, Realtime, Storage, Edge Functions), TanStack Query, Zod, NativeWind, Tailwind, Vitest, Jest, Playwright',
      ],
    ],
    sections: [
      {
        title: 'Masalahnya',
        paragraphs: [
          'Uang di rumah kami kesebar di dua rekening bank, beberapa e-wallet, uang tunai, sedikit emas, dan satu kartu kredit. Spreadsheet bareng langsung berantakan begitu dua orang ngedit dari HP. Aplikasi yang kami coba kalau nggak cuma buat satu orang, ya fitur pentingnya dikunci di balik langganan.',
          'Aku pengen satu tempat di mana kami berdua bisa nyatet pengeluaran pas kejadian dan langsung lihat angka yang sama, dari device apa pun yang lagi dipegang.',
        ],
        images: [shot(features, 'Layar beranda, wallet, dan analisis Saku')],
      },
      {
        title: 'Satu rumah tangga, banyak kantong',
        paragraphs: [
          'Tiap baris data punya rumah tangganya sendiri, dan yang ngecek akses itu row-level security di Postgres, bukan aplikasinya. Wallet bisa dipakai bareng atau punya satu orang. Transaksi bisa ditandai punya satu anggota atau beberapa, jadi “aku habis berapa” dan “kita habis berapa” sama-sama dihitung dari data yang sama.',
          'Gabung ke rumah tangga cukup lewat link undangan atau QR code. Kalau keluar, wallet yang cuma punyamu ikut pindah ke ruang pribadi, dan yang dipakai bareng tetap di keluarga. Pakai Saku sendirian juga jalan dengan cara yang sama: rumah tangga isi satu orang, dan nggak ada fitur yang nungguin pasangan.',
        ],
      },
      {
        title: 'Real time tanpa server sendiri',
        paragraphs: [
          'Pas Ani nyimpen pengeluaran di HP-nya, laptop Budi langsung nampilin sesaat kemudian, tanpa server buatanku di tengahnya. Trigger Postgres nge-broadcast pesan kecil `{ table, op, by, via }` di channel Supabase Realtime milik rumah tangga itu. HP-nya ngebales dengan cuma nge-refetch cache TanStack Query yang diisi tabel itu, dan web-nya dengan nge-render ulang halamannya di server.',
          'Di HP, layar si penulis juga nggak nunggu bolak-balik ke server: tiap perubahan langsung tampil secara optimistic, dan kalau gagal, dibalikin lagi.',
          'Versi pertamanya ngelewatin pesan dari user yang lagi login, jadi pengeluaran yang aku simpan di HP nggak muncul di laptopku sendiri sampai halamannya di-reload. Sekarang trigger-nya juga nambahin `via`, platform yang nulis datanya, dibaca dari header `x-saku-client` yang sekarang dikirim tiap aplikasi, dan aplikasi nge-refresh kalau yang nulis orang lain atau nulisnya dari platform lain. Dua tab web dengan akun yang sama **masih nggak saling update**, tapi itu jarang kejadian.',
        ],
        images: [
          shot(sync, 'Pengeluaran yang disimpan di HP muncul di laptop'),
        ],
      },
      {
        title: 'Tetap jalan tanpa sinyal',
        paragraphs: [
          'Saku sering dipakai di tempat yang sinyalnya jelek, kayak di toko atau di jalan. Hampir semua yang dilakuin di sana disimpan dulu di antrean berurutan di HP, terus kekirim sendiri begitu sinyal balik: nambah, ngedit, atau ngehapus transaksi, nyocokin saldo dompet, nyatet temen yang bayar utang, narik uang dari tabungan, sampai bikin atau ngedit wallet, utang, target tabungan, budget, kategori, dan transaksi berulang. Aplikasinya juga tetap bisa dibuka tanpa sinyal: data login dibaca dari HP, bukan nunggu refresh token yang nggak bisa nyampe ke server.',
          'Catatan baru itu bagian yang gampang. Tiap catatan bawa id yang dibikin di HP dan ditulis `on conflict do nothing`, jadi kalau kekirim telat atau dobel, nggak bakal kecatat dua kali. Karena id-nya udah final dari awal, wallet yang dibikin pas offline langsung bisa dipakai nyatet pengeluaran pas offline juga, dan antreannya ngirim wallet itu duluan.',
          'Bagian yang susah itu edit. Kalau Budi ngubah “Makan siang” pas offline, sementara Ani ngubah baris yang sama pas online, versi Budi yang kekirim belakangan bakal diam-diam ngehapus perubahan Ani. Makanya edit yang ngantre dikirim sebagai compare-and-set, pakai versi baris yang dijaga trigger Postgres (`updated_at`, `updated_by`). Biasanya nggak ada yang nyentuh baris itu, jadi editnya langsung masuk tanpa nanya apa-apa. Kalau beneran bentrok, **yang ditanya cuma orang yang tadinya offline**: pakai versiku, atau pakai versi Ani. Ani nggak pernah diganggu soal perubahan yang bukan dia yang bikin.',
          'Penyesuaian saldo dihitung pas dikirim, bukan pas diketik, dan nunggu giliran di belakang semua yang ngantre sebelumnya. Jadi saldonya tetap pas di angka yang dilihat user di aplikasi banknya, walaupun Ani sempat nyatet sesuatu di dompet itu.',
        ],
      },
      {
        title: 'Cepat dicatat, gampang dicari',
        paragraphs: [
          'Makin banyak langkahnya, makin banyak transaksi yang kelewat. Jadi form transaksi baru langsung kebuka di kategori default-mu, atau di kategori yang paling sering dipakai 60 hari terakhir, dan kategori langganan lainnya tinggal sekali tap. Beberapa hal lain yang bikin nyatet lebih ringkas:',
        ],
        list: [
          '**Catat lagi.** Kalau dalam 60 hari ada tiga catatan yang diawali kata yang sama, misalnya “Kopi”, kata itu jadi tombol di beranda HP. Sekali tap, form-nya kebuka dan udah terisi kayak catatan terakhir.',
          '**Hitung langsung di kolom nominal.** Patungan tinggal ketik `150000/2` di kolomnya. Di HP ada tombol + − × ÷ sendiri, dan yang disimpan cuma hasilnya.',
          '**Simpan & tambah lagi.** Form-nya tetap kebuka, dan tanggal, dompet, serta kategorinya nggak berubah, pas buat nyatet belanjaan seharian sekaligus.',
          '**Pencarian nggak cuma dari catatan.** Catatan sering pendek atau kosong, jadi pencariannya juga nyocokin kategori, dompet, dan nominal yang persis.',
          '**Pengingat harian**, kalau mau dinyalain. Di hari yang udah ada catatannya, pengingatnya nggak muncul.',
        ],
      },
      {
        title: 'Nyatet lewat chat',
        paragraphs: [
          'Buka aplikasi tiap kali beli kopi itu langkah yang paling sering dilewatin. Makanya Saku punya **bot Telegram**: kirim `kopi 20rb gopay`, dan kopi Rp20.000 langsung kecatat dari wallet GoPay. Balasannya ada tombol buat ganti kategori, ganti dompet, atau batal. Tiap Senin pagi bot-nya ngirim ringkasan minggu lalu: uang keluar, uang masuk, naik atau turunnya pengeluaran dari minggu sebelumnya, dan tiga kategori terbesar.',
          'Nggak ada AI di dalamnya. Pesannya dibaca pakai aturan tetap, jadi biaya jalaninnya nol. Kalau nominalnya bisa berarti dua hal, misalnya cuma `20`, bot-nya nanya “Rp20 atau Rp20.000?”, bukan nebak. Kalau kategorinya nggak disebut, bot-nya lihat dulu catatan serupa dari orang itu biasanya masuk kategori apa.',
          'Bot-nya jalan sebagai Supabase Edge Function. Telegram bisa ngirim pesan yang sama dua kali, jadi tiap catatan diikat ke update id pesannya, dan kiriman ulang nggak bikin catatan dobel. Akun disambungin pakai kode sekali pakai dari Pengaturan yang hangus dalam sepuluh menit, dan bot-nya cuma bisa ngubah atau batalin **transaksi yang dia catat sendiri**.',
        ],
      },
      {
        title: 'Aturan uang cuma ada di satu tempat',
        paragraphs: [
          'Web dan HP nggak nyimpen aturan uang sendiri, jadi saldonya nggak mungkin dihitung dengan dua cara berbeda. Dua-duanya import satu package TypeScript bareng yang isinya schema Zod dan pembentuk baris buat semua yang mereka tulis. Beberapa aturan di dalamnya:',
        ],
        list: [
          '**Kartu kredit ditagih per siklus.** Tagihan tutup di tanggal cetak dan jatuh tempo di tanggal lain, dua-duanya disesuaikan buat bulan yang pendek. Aplikasinya misahin yang masih ditagih di lembar tagihan dari yang dibelanjain setelah tanggal cetak, dihitung pakai hari lokal user, bukan di SQL, karena di sana `current_date` itu UTC dan bakal bilang masih kemarin selama tujuh jam pertama tiap hari di Jakarta.',
          '**Emas disimpan dalam gram.** Nilai rupiahnya ngikutin snapshot harga harian, dan tiap wallet emas bisa pakai harga toko emasnya sendiri.',
          '**Riwayat tetap jujur.** Wallet bisa ganti dari dompet harian ke tabungan dan balik lagi. Tiap transaksi lama dinilai dari status wallet-nya di tanggal itu, jadi ganti status wallet nggak diam-diam ngubah angka bulan lalu.',
        ],
        images: [
          shot(money, 'Input cepat dan tagihan kartu kredit per siklus'),
        ],
      },
      {
        title: 'Berapa yang aman dipakai?',
        paragraphs: [
          'Saldo doang bisa nipu, karena sebagian udah jadi jatah tagihan minggu depan. Makanya yang paling atas di beranda itu angka **aman dipakai sampai akhir bulan**: uang harianmu dikurangi semua yang masih harus dibayar sampai saat itu, dari tagihan rutin dan jatah tabungan sampai utang dan tagihan kartu kredit. Pemasukan yang belum masuk nggak pernah dihitung.',
          'Di situ juga ada **skor kesehatan keuangan dari 0 sampai 100**. Dana darurat nilainya 40 poin, penuh kalau cukup buat enam bulan pengeluaran. Sisanya, 60 poin, dibagi rata antara seberapa besar pemasukan yang kepakai buat cicilan dan seberapa banyak yang tersisa tiap bulan. Pemasukan dan pengeluarannya dirata-rata dari tiga bulan penuh terakhir, tanpa pinjaman dan penyesuaian saldo, jadi ngutang nggak pernah kelihatan kayak dapat uang. Kalau belum ada pemasukan buat dibandingin, aplikasinya bilang datanya belum cukup, bukan ngarang angka.',
          'Dua angka ini dihitung di package bareng yang sama dengan aturan di atas, jadi cara hitung di web dan di HP pasti sama.',
        ],
      },
      {
        title: 'Bahasa Indonesia dan Inggris',
        paragraphs: [
          'Seluruh aplikasinya jalan dalam dua bahasa, di web maupun di HP, dan tiap anggota keluarga bisa pilih sendiri. Dua aplikasinya ngambil tiap kata dari sepasang file locale yang sama, dan ada test yang gagal kalau sebuah key cuma ada di satu bahasa atau cuma dipakai di satu aplikasi.',
        ],
        images: [shot(goals, 'Target tabungan di web dan di HP')],
      },
      {
        title: 'Rilis ke keluarga tanpa biaya',
        paragraphs: [
          'Aplikasinya harus tetap gratis, buat dibikin maupun dipakai: nggak ada biaya store dan nggak ada layanan push berbayar. Jadi Android di-install dari web-nya. APK-nya ada di satu alamat tetap, dan tombol download serta QR code di web selalu ngarah ke situ. Kebanyakan perbaikan dikirim over the air pakai EAS Update, jadi nggak ada yang perlu install ulang; cuma perubahan native yang butuh APK baru. Pengingatnya pakai notifikasi lokal, bukan push.',
        ],
      },
      {
        title: 'Biar terasa punya sendiri',
        paragraphs: [
          'Ada sembilan warna aksen dan sembilan belas background, dari warna polos sampai batik, plus foto sendiri, semuanya didefinisikan sekali di package bareng. Di keluarga kami, ada yang pakai foto, ada yang batik atau background lain. Aksennya pakai OKLCH dan dites kontrasnya, dan warna yang punya arti buat uang (hijau pemasukan, merah pengeluaran) nggak pernah berubah. Background foto dikasih lapisan gelap yang dites biar judul tetap di 4.5:1 atau lebih di atas gambar apa pun.',
        ],
        images: [
          shot(themes, 'Tema gelap dan terang dengan warna aksen berbeda'),
          shot(web, 'Dashboard web dengan tema terang'),
        ],
      },
      {
        title: 'Trade-off',
        paragraphs: [
          '**Nggak ada import dari bank.** Tiap transaksi dicatat manual, jadi kredensial bank nggak pernah masuk ke aplikasi, gantinya ya ngetik sedikit.',
          '**Bot-nya cuma ngerti bahasa Indonesia**, dan cuma bisa nyatet pemasukan dan pengeluaran. Transfer, utang, dan tabungan tetap lewat aplikasi.',
          '**Belum ada di store.** Android di-install sebagai APK dari web-nya dan versi iPhone di-install lokal: cukup buat keluarga, tapi belum rilis publik.',
          '**Ngehapus butuh sinyal.** Ngehapus wallet, utang, budget, atau target tabungan masih butuh koneksi, karena server ngecek dulu apakah datanya masih dipakai, dan kalau baru nolak belakangan, pas user udah lanjut ngapain, malah lebih repot. Pas offline, aplikasinya langsung bilang dari awal dan nggak ngubah apa-apa di layar.',
        ],
      },
      {
        title: 'Dalam angka',
        paragraphs: [],
        list: [
          'Sekitar 1.000 commit sejak Juli 2026',
          '69 migration database',
          '600+ unit test mobile, plus suite Vitest buat package bareng dan web, dan satu smoke test Playwright buat auth guard',
        ],
      },
      {
        title: 'Rencana ke depan',
        paragraphs: ['Beberapa yang lagi aku jajaki, **belum janji**:'],
        list: [
          '**Tanya ke asisten AI sendiri.** Sambungin Saku ke asisten kayak Claude, terus tanya “bulan ini kita habis berapa buat makan?”',
          '**Investasi.** Reksadana, saham, dan deposito, di samping wallet dan emas yang udah ada.',
          '**Scan struk** jadi rincian per item.',
          '**Rilis di Play Store dan App Store.**',
        ],
      },
    ],
    watch: 'Lihat videonya',
    open: 'Buka Saku',
    android: 'Android: download APK-nya dari web',
    stores: 'Play Store & App Store:',
    soon: 'Segera hadir',
    video: 'Video promo Saku',
    next: 'Studi kasus berikutnya: pembuat CV yang nggak butuh server',
    back: 'Balik ke portfolio',
  }
);

const SakuCaseStudy = () => {
  const { lang } = useLang();
  const t = T[lang];
  const video = useRef<HTMLVideoElement>(null);

  const watch = () => {
    video.current?.scrollIntoView({ block: 'center' });
    // a click counts as a user gesture, so playing with sound is allowed
    video.current?.play().catch(() => {});
  };

  return (
    <CaseStudyArticle
      t={t}
      nextHref={CASE_STUDY.resumeBuilder}
      actions={
        <div className="space-y-3">
          <div className="flex flex-wrap gap-3">
            <Button onClick={watch}>
              <RiPlayFill /> {t.watch}
            </Button>
            <a
              href={WEB}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: 'outline' })}
            >
              {t.open} <RiExternalLinkLine />
            </a>
          </div>
          <ul className="text-muted-foreground space-y-1.5 text-sm">
            <li>{t.android}</li>
            <li>
              {t.stores} {/* same badge as the project card's "coming soon" */}
              <span className="border-primary/40 bg-primary/10 text-primary border px-1.5 py-0.5 text-xs font-medium">
                {t.soon}
              </span>
            </li>
          </ul>
        </div>
      }
    >
      <video
        ref={video}
        src={VIDEO}
        poster={poster}
        controls
        playsInline
        preload="none"
        aria-label={t.video}
        width={1280}
        height={720}
        className="aspect-video w-full rounded-md border bg-black"
      />
    </CaseStudyArticle>
  );
};

export default SakuCaseStudy;
