import { RiDownloadLine } from '@remixicon/react';
import { toast } from 'sonner';

import { useState } from 'react';

import { ADITYA_RESUME } from '@/lib/aditya';
import { translations } from '@/lib/i18n';

import { useLang } from './language-provider';
import { Button } from './ui/button';
import { Spinner } from './ui/spinner';

const T = translations(
  {
    resume: 'My Resume',
    failed: "Couldn't create the CV. Please try again.",
  },
  {
    resume: 'Download CV',
    failed: 'Gagal bikin CV. Coba lagi ya.',
  }
);

// Downloads Aditya's CV as a PDF, from the hero and from the contact section
export const CvButton = () => {
  const { lang } = useLang();
  const t = T[lang];
  const [downloading, setDownloading] = useState(false);

  const download = async () => {
    setDownloading(true);
    try {
      // the PDF library only loads when someone actually asks for the CV
      const { downloadResume } = await import('@/pages/resume/download');
      await downloadResume(ADITYA_RESUME);
    } catch {
      toast.error(t.failed);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      className="h-12 px-4 text-sm/relaxed"
      disabled={downloading}
      onClick={download}
    >
      {downloading ? <Spinner /> : <RiDownloadLine />}
      {t.resume}
    </Button>
  );
};
