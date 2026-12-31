import { useLang } from '@/components/language-provider';
import ScrollVelocity from '@/components/scroll-velocity';
import { ShinyText } from '@/components/shiny-text';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

import { EXPERIENCES } from '@/lib/aditya';
import { translations } from '@/lib/i18n';
import { reveal } from '@/lib/reveal';

import Process from './process';

const T = translations(
  {
    eyebrow: '⚡︎ Work History',
    title: 'Experience',
    intro:
      "Where I've worked and what I did there, from government and banking to enterprise platforms.",
    years: 'Years of Shipping Web & Mobile Products',
    summary:
      'From national procurement to core banking and enterprise platforms. These days most of my time goes into frontend architecture, performance, PR reviews, and helping new teammates get up to speed.',
  },
  {
    eyebrow: '⚡︎ Riwayat Kerja',
    title: 'Pengalaman',
    intro:
      'Pernah kerja di mana aja dan ngapain aja di sana, dari pemerintahan, perbankan, sampai platform enterprise.',
    years: 'Tahun Bikin Produk Web & Mobile',
    summary:
      'Dari pengadaan nasional sampai core banking dan platform enterprise. Sekarang waktuku lebih banyak habis buat arsitektur frontend, performa, review PR, dan bantu rekan baru cepat nyambung sama codebase.',
  }
);

const Experience = () => {
  const { lang } = useLang();
  const t = T[lang];

  return (
    <section
      id="experience"
      className="scroll-mt-(--header-height) space-y-16 pt-16"
    >
      <div className="container grid grid-cols-1 gap-6 md:grid-cols-5">
        <div className="relative md:col-span-2">
          <div className="sticky top-[calc(var(--header-height)+2rem)] space-y-4">
            <ShinyText
              text={t.eyebrow}
              speed={2}
              delay={0}
              color="var(--primary-text)"
              shineColor="#ffffff"
              spread={120}
              direction="left"
              yoyo={false}
              pauseOnHover={false}
              disabled={false}
              className="text-primary font-bold"
            />
            <h2 className="text-4xl font-bold lg:text-5xl">{t.title}</h2>
            <p className="text-muted-foreground font-sans text-sm md:text-base">
              {t.intro}
            </p>
          </div>
        </div>

        <div className="md:col-span-3">
          <Accordion>
            {EXPERIENCES.map(exp => (
              <AccordionItem key={exp.id} ref={reveal} value={exp.id}>
                <AccordionTrigger hideArrow className="items-end">
                  <div className="flex flex-col text-base">
                    {exp.company}
                    <span className="text-muted-foreground text-xs">
                      {exp.role}
                    </span>
                  </div>

                  <span className="text-muted-foreground whitespace-nowrap">
                    {exp.duration[lang]}
                  </span>
                </AccordionTrigger>

                <AccordionContent>
                  <ul className="text-muted-foreground list-disc space-y-2 pl-4 font-sans">
                    {exp.jobdesc[lang].map((desc, index) => (
                      <li key={index}>{desc}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>

      <Process />

      {/* the one coloured band on the page; index.css turns --foreground into dark ink in here.
          overflow-clip keeps the drifting backdrop inside the band */}
      <div className="years bg-primary text-foreground flex flex-col space-y-12 overflow-clip py-24 text-center">
        <div className="relative">
          <div className="years-backdrop pointer-events-none">
            <ScrollVelocity
              texts={['DEVELOPMENT • ARCHITECTURE • PERFORMANCE •']}
              velocity={100}
              className="text-stroke pointer-events-none text-[14rem] leading-[0.8] font-black md:text-[17rem]"
              numCopies={2}
              damping={50}
              stiffness={400}
            />
          </div>

          <div className="years-number absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
            <ShinyText
              text="5⁺"
              speed={2}
              delay={0}
              color="var(--foreground)"
              shineColor="#ffffff"
              spread={120}
              direction="left"
              yoyo={false}
              pauseOnHover={false}
              disabled={false}
              className="text-[13rem] leading-none font-bold md:text-[18rem]"
            />
          </div>
        </div>

        <div className="relative container max-w-4xl space-y-4">
          <h3 className="text-3xl font-bold md:text-5xl md:leading-tight">
            <span className="sr-only">5⁺</span> {t.years}
          </h3>

          <p className="font-sans text-sm text-balance md:text-lg">
            {t.summary}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Experience;
