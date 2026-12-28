import { useLang } from '@/components/language-provider';
import { ShinyText } from '@/components/shiny-text';

import { translations } from '@/lib/i18n';
import { reveal } from '@/lib/reveal';

const T = translations(
  {
    eyebrow: '⚡︎ How I Work',
    title: 'From first discussion to production',
    intro: 'The path a feature takes when I own it end to end.',
    steps: [
      [
        'Discuss',
        "Scope it with PMs and stakeholders, and don't start until the problem and the edge cases are clear.",
      ],
      [
        'Design',
        'Choose the simplest structure that holds: data flow, typed boundaries, and reuse before anything new.',
      ],
      [
        'Build',
        "Keep the changes small and typed, and don't skip tests on the flows that can't break.",
      ],
      [
        'Review',
        'Review for business logic, not just code, and leave the trade-offs written down for the next engineer.',
      ],
      [
        'Ship',
        "Choose the safest path to prod for this change, and don't call it done until it's stable there.",
      ],
    ],
  },
  {
    eyebrow: '⚡︎ Cara Kerja',
    title: 'Dari diskusi pertama sampai production',
    intro: 'Jalur yang dilewati satu fitur kalau kupegang dari ujung ke ujung.',
    steps: [
      [
        'Diskusi',
        'Bahas scope bareng PM dan stakeholder, dan belum mulai sebelum masalah dan edge case-nya jelas.',
      ],
      [
        'Rancang',
        'Pilih struktur paling simpel yang kuat: alur data, batasan yang typed, dan pakai ulang dulu sebelum bikin baru.',
      ],
      [
        'Bangun',
        'Jaga perubahan tetap kecil dan typed, dan jangan lewatin test di alur yang nggak boleh rusak.',
      ],
      [
        'Review',
        'Review logika bisnisnya, bukan cuma kodenya, dan tinggalin catatan trade-off buat engineer berikutnya.',
      ],
      [
        'Rilis',
        'Pilih jalur paling aman ke prod buat perubahan ini, dan belum dianggap selesai sebelum stabil di sana.',
      ],
    ],
  }
);

// The steps light up as the page scrolls (see .story in index.css). On large screens a marker
// runs along the track with them, and where the screen is tall enough the section is pinned
// while it does.
const Process = () => {
  const { lang } = useLang();
  const t = T[lang];

  return (
    <div className="container">
      <div className="story">
        <div className="pinned:sticky pinned:top-(--header-height) pinned:flex pinned:h-[calc(100svh-var(--header-height))] pinned:flex-col pinned:justify-center space-y-10 lg:space-y-12">
          <div className="max-w-3xl space-y-4 lg:grid lg:max-w-none lg:grid-cols-2 lg:items-end lg:space-y-0 lg:gap-x-8 lg:gap-y-2">
            <ShinyText
              text={t.eyebrow}
              color="var(--primary-text)"
              className="text-primary font-bold lg:col-span-2"
            />
            <h3 className="text-4xl font-bold lg:text-5xl lg:leading-tight">
              {t.title}
            </h3>
            <p className="text-muted-foreground font-sans text-sm md:text-base">
              {t.intro}
            </p>
          </div>

          <div className="space-y-6">
            {/* ends where the last step starts: the grid below has no column gap, so step i sits at i/5 */}
            <div
              aria-hidden
              className="relative hidden h-3 w-4/5 overflow-x-clip lg:block"
            >
              <div className="bg-border absolute inset-x-0 top-1/2 h-px -translate-y-1/2" />
              <div className="story-fill absolute inset-0 flex items-center">
                <div className="bg-primary h-0.5 flex-1" />
                <div className="bg-primary size-3" />
              </div>
            </div>

            <ol className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
              {t.steps.map(([name, text], i) => (
                <li
                  key={name}
                  ref={reveal}
                  className="story-step space-y-2 pr-6"
                  style={{ '--i': i } as React.CSSProperties}
                >
                  <span
                    aria-hidden
                    className="story-number text-primary block text-6xl font-bold xl:text-7xl"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h4 className="text-lg font-bold">{name}</h4>
                  <p className="text-muted-foreground font-sans text-sm">
                    {text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Process;
