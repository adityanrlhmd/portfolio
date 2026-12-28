import {
  RiArrowRightUpLine,
  RiFileCopyLine,
  RiGithubFill,
  RiLinkedinBoxFill,
  RiMailLine,
} from '@remixicon/react';
import { toast } from 'sonner';

import { CvButton } from '@/components/cv-button';
import { useLang } from '@/components/language-provider';
import { ShinyText } from '@/components/shiny-text';
import { Button, buttonVariants } from '@/components/ui/button';

import { ADITYA_RESUME } from '@/lib/aditya';
import { SOCIALS } from '@/lib/config';
import { highlight } from '@/lib/highlight';
import { translations } from '@/lib/i18n';
import { reveal } from '@/lib/reveal';
import { cn } from '@/lib/utils';

const T = translations(
  {
    eyebrow: "⚡︎ Let's Connect",
    title: "Let's **build something** together",
    intro:
      "Open to new roles, freelance work, or just a chat about building web and mobile apps. Email me and I'll get back to you soon.",
    copy: 'Copy email',
    copied: 'Email copied',
    copyFailed: "Couldn't copy the email. Please select it instead.",
    newTab: 'opens in a new tab',
  },
  {
    eyebrow: '⚡︎ Yuk Ngobrol',
    title: 'Yuk **bikin sesuatu** bareng',
    intro:
      'Lagi terbuka buat posisi baru, kerjaan freelance, atau sekadar ngobrol soal bikin aplikasi web dan mobile. Email aja, nanti aku balas secepatnya.',
    copy: 'Salin email',
    copied: 'Email disalin',
    copyFailed: 'Gagal nyalin email. Blok aja alamatnya ya.',
    newTab: 'buka di tab baru',
  }
);

const { email } = ADITYA_RESUME;

const PROFILES = [
  { label: 'LinkedIn', href: SOCIALS.linkedin, icon: RiLinkedinBoxFill },
  { label: 'GitHub', href: SOCIALS.github, icon: RiGithubFill },
];

const Contact = () => {
  const { lang } = useLang();
  const t = T[lang];

  // for visitors without a mail app, where the mailto link does nothing
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      toast.success(t.copied);
    } catch {
      toast.error(t.copyFailed);
    }
  };

  return (
    <section id="contact" className="scroll-mt-(--header-height) pt-24 pb-16">
      <div className="@container container space-y-12 text-center">
        <div ref={reveal} className="space-y-4">
          <ShinyText
            text={t.eyebrow}
            color="var(--primary-text)"
            className="text-primary font-bold"
          />
          {/* sized from the container so the page ends on its biggest line: two lines at any width */}
          <h2 className="text-[length:min(7rem,100cqw/11)] leading-[1.05] font-bold tracking-tight text-balance">
            {highlight(t.title)}
          </h2>
          <p className="text-muted-foreground mx-auto max-w-2xl font-sans text-sm md:text-lg">
            {t.intro}
          </p>
        </div>

        <div ref={reveal} className="flex flex-wrap justify-center gap-3">
          {/* the main action: the address itself, with its copy button attached */}
          <div className="flex">
            <a
              href={`mailto:${email}`}
              className={cn(
                buttonVariants({
                  size: 'lg',
                  className: 'h-12 px-4 text-sm/relaxed',
                })
              )}
            >
              <RiMailLine />
              {email}
            </a>
            <Button
              type="button"
              variant="outline"
              className="size-12 border-s-0"
              aria-label={t.copy}
              onClick={copyEmail}
            >
              <RiFileCopyLine />
            </Button>
          </div>

          {PROFILES.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} (${t.newTab})`}
              // cn, so the size classes here win over the variant's own
              className={cn(
                buttonVariants({
                  variant: 'outline',
                  size: 'lg',
                  className: 'h-12 px-4 text-sm/relaxed',
                })
              )}
            >
              <Icon />
              {label}
              <RiArrowRightUpLine />
            </a>
          ))}
          <CvButton />
        </div>
      </div>
    </section>
  );
};

export default Contact;
