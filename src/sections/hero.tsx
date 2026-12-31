import AutoScroll from 'embla-carousel-auto-scroll';

import { Suspense, lazy, useEffect, useState } from 'react';

import { CvButton } from '@/components/cv-button';
import { GridBeam } from '@/components/grid-beam';
import { useLang } from '@/components/language-provider';
import { ShinyText } from '@/components/shiny-text';
import { TextType } from '@/components/text-type';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';

import { useMediaQuery } from '@/hooks/use-media-query';

import { SKILLS } from '@/lib/config';
import { highlight } from '@/lib/highlight';
import { translations } from '@/lib/i18n';
import { cn } from '@/lib/utils';

// three.js + rapier live in their own chunk so the page renders before the 3D card
const Lanyard = lazy(() =>
  import('@/components/lanyard').then(m => ({ default: m.Lanyard }))
);

const T = translations(
  {
    headline: 'A **software engineer** who keeps it simple',
    typed: [
      'Welcome to **my digital space**',
      '5+ years building **web and mobile products**',
      'At home in **frontend architecture** and **performance**',
    ],
    intro:
      'I build web and mobile apps for government, banking, and enterprise products. Frontend architecture and performance are part of my everyday work: keeping big codebases tidy enough that the next person can work on them without guessing, and keeping pages fast as the product grows.',
    connect: "Let's Connect",
  },
  {
    headline: '**Software engineer** yang ubah ribet jadi simpel',
    typed: [
      'Selamat datang di **ruang digitalku**',
      '5+ tahun bikin **produk web dan mobile**',
      'Sehari-hari urus **arsitektur frontend** dan **performa**',
    ],
    intro:
      'Bikin aplikasi web dan mobile buat produk pemerintahan, perbankan, dan enterprise. Arsitektur frontend dan optimasi performa udah jadi kerjaan sehari-hari: jaga codebase besar tetap rapi biar developer berikutnya nggak perlu nebak-nebak, dan jaga halaman tetap cepat walau produknya makin besar.',
    connect: 'Yuk Ngobrol',
  }
);

const Hero = () => {
  const isLarge = useMediaQuery('(min-width: 1024px)');
  const { lang } = useLang();
  const t = T[lang];
  // start fetching the 3D card once the page has painted, so it doesn't compete with the first render
  const [show3d, setShow3d] = useState(false);

  useEffect(() => {
    const ric =
      window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 200));
    const cic = window.cancelIdleCallback ?? clearTimeout;
    const id = ric(() => setShow3d(true));
    return () => cic(id);
  }, []);

  return (
    <section id="home" className="scroll-mt-(--header-height)">
      <GridBeam>
        <div className="container flex flex-col items-center gap-8 lg:flex-row">
          <div className="h-72 w-full md:h-125 lg:h-[calc(100vh-var(--header-height)-var(--announcement-height)-5rem)] lg:w-1/3">
            <Suspense>
              {/* key remounts the canvas, since the camera is only read on mount */}
              {show3d && (
                <Lanyard
                  key={isLarge ? 'lg' : 'sm'}
                  position={[-5, 0, isLarge ? 15 : 10]}
                  gravity={[0, -40, 0]}
                />
              )}
            </Suspense>
          </div>

          <div className="@container z-10 w-full space-y-4 pt-0 lg:w-2/3 lg:p-0">
            <h1>
              <ShinyText
                text={
                  <>
                    <span aria-hidden>⚡︎ </span>Aditya Hamda
                  </>
                }
                color="var(--primary-text)"
                className="text-primary font-bold"
              />
              <span className="sr-only">, software engineer</span>
            </h1>
            <div className="space-y-2">
              {/* sized from the column so the longest line (22 characters in both languages)
                  always fits: two lines at any width, never a word left alone on a third */}
              <p className="text-[length:min(5rem,100cqw/13)] leading-[1.1] font-bold tracking-tight">
                {highlight(t.headline)}
              </p>
              {/* phones keep room for two lines, since the longer sentence wraps there:
                  without it the text below would jump up and down as it types */}
              <div className="text-muted-foreground min-h-[2lh] text-sm sm:min-h-0 lg:text-base">
                <TextType
                  // starts typing over in the new language instead of mixing the two
                  key={lang}
                  text={t.typed}
                  typingSpeed={75}
                  pauseDuration={1500}
                  showCursor
                  cursorCharacter="_"
                  deletingSpeed={50}
                  variableSpeed={{ min: 60, max: 120 }}
                  cursorBlinkDuration={0.5}
                  pauseWhenHidden
                />
              </div>
            </div>

            <p className="text-muted-foreground font-sans text-sm sm:text-base lg:text-lg">
              {t.intro}
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                className={cn(
                  buttonVariants({
                    variant: 'default',
                    size: 'lg',
                    className:
                      'decrypted-btn hover:bg-primary h-12 px-4 text-sm/relaxed',
                  })
                )}
              >
                <span>{t.connect}</span>
              </a>
              <CvButton />
            </div>
          </div>
        </div>

        <Carousel
          plugins={[
            AutoScroll({
              stopOnInteraction: false,
              speed: 1.5,
            }),
          ]}
          opts={{ dragFree: true, loop: true, watchDrag: false }}
          className="mt-10 flex h-20 w-full items-center justify-center border-y lg:mt-0"
        >
          <CarouselContent className="-ml-1 items-center">
            {Object.values(SKILLS).map((skill, index) => (
              <CarouselItem
                key={index}
                className="basis-[40%] pl-1 md:basis-1/6 lg:basis-1/9 xl:basis-1/11"
              >
                <div className="p-1">
                  <Card className="hover:text-primary h-fit border-none p-0 shadow-none">
                    <CardContent className="flex h-fit items-center justify-center gap-2 border-none px-2 py-2">
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        title={skill.name}
                        className={cn(
                          'size-4 object-contain sm:size-6',
                          skill.inverted && 'dark:invert'
                        )}
                      />
                      <span className="line-clamp-1 text-xs">{skill.name}</span>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </GridBeam>
    </section>
  );
};

export default Hero;
