import { NAVIGATIONS, TOOLS_HUB } from '@/lib/config';
import { translations } from '@/lib/i18n';
import { cn } from '@/lib/utils';

import { useLang } from './language-provider';
import { LetterGlitch } from './letter-glitch';

const T = translations(
  {
    navigate: 'Navigate',
    tools: 'Free tools for your job search →',
    rights: 'All rights reserved.',
  },
  {
    navigate: 'Navigasi',
    tools: 'Tools gratis buat cari kerja →',
    rights: 'Hak cipta dilindungi undang-undang.',
  }
);

const YEAR = new Date().getFullYear();

export const Footer = ({ minimal = false }: { minimal?: boolean }) => {
  const { lang } = useLang();
  const t = T[lang];

  return (
    // On the home page this is the last row of the contact section above it, so its line
    // is only as wide as the content. Elsewhere it's a footer of its own, with a full line.
    <footer className={cn(minimal && 'border-t')}>
      <div className="text-muted-foreground container text-xs lg:text-sm">
        <div
          className={cn(
            'space-y-3 py-4 text-center',
            !minimal && 'border-t py-6'
          )}
        >
          {!minimal && (
            <nav aria-label={t.navigate}>
              <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                {NAVIGATIONS.map(nav => (
                  <li key={nav.href}>
                    <a
                      href={nav.href}
                      className="hover:text-foreground transition-all"
                    >
                      {nav.title[lang]}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={TOOLS_HUB.href}
                    className="text-foreground font-semibold hover:underline"
                  >
                    {t.tools}
                  </a>
                </li>
              </ul>
            </nav>
          )}

          <p>
            Copyright © {YEAR} Aditya Hamda. {t.rights}
          </p>
        </div>
      </div>

      {/* three rows of letters, edge to edge, as the last thing on the home page */}
      {!minimal && (
        <div aria-hidden className="h-15">
          <LetterGlitch glitchColors={['#35530e', '#7ccf00']} />
        </div>
      )}
    </footer>
  );
};
