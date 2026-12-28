import { downloadResume } from '@/pages/resume/download';
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { ADITYA_RESUME } from '@/lib/aditya';

import App from '../App';

vi.mock('@/pages/resume/download', () => ({
  downloadResume: vi.fn(async () => {}),
}));

describe('App', () => {
  afterEach(() => window.history.pushState({}, '', '/'));

  it('renders without crashing', () => {
    render(<App />);
    expect(document.body).toBeInTheDocument();
  });

  it('gives a tool the tools nav instead of the site navigation, and a copyright-only footer', async () => {
    window.history.pushState({}, '', '/tools/resume');
    render(<App />);
    // the loading frame already has the nav, so wait for the page itself; its chunk
    // pulls in the PDF library and can take over a second under a full test run
    expect(
      await screen.findByRole(
        'button',
        { name: "Fill with Aditya's data" },
        { timeout: 5000 }
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole('navigation', { name: 'Tools' })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: 'Experience' })
    ).not.toBeInTheDocument();
    expect(screen.getByText(/Copyright ©/)).toBeInTheDocument();
    expect(
      within(screen.getByRole('contentinfo')).queryByRole('navigation')
    ).not.toBeInTheDocument();
  });

  it('serves the cover letter tool at /cover-letter', async () => {
    window.history.pushState({}, '', '/tools/cover-letter');
    render(<App />);
    expect(
      await screen.findByRole('navigation', { name: 'Tools' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Cover Letter' })
    ).toBeInTheDocument();
    // the page's own chunk, not the loading frame
    expect(
      await screen.findByLabelText('Company', {}, { timeout: 5000 })
    ).toBeInTheDocument();
  });

  it('lists every tool in the tools nav, marks the open one, and opens it from the header menu', async () => {
    window.history.pushState({}, '', '/tools/keyword-check');
    render(<App />);
    const nav = await screen.findByRole('navigation', { name: 'Tools' });
    expect(within(nav).getByRole('link', { name: 'Tools' })).toHaveAttribute(
      'href',
      '/tools'
    );
    expect(
      within(nav).getByRole('link', { name: 'Resume Builder' })
    ).toHaveAttribute('href', '/tools/resume');
    expect(
      within(nav).getByRole('link', { name: 'Keyword Checker' })
    ).toHaveAttribute('aria-current', 'page');

    await userEvent.click(
      within(screen.getByRole('banner')).getByRole('button', {
        name: 'Tools menu',
      })
    );
    const sheet = await screen.findByRole('dialog');
    expect(
      within(sheet).getByRole('link', { name: 'Salary Calculator' })
    ).toHaveAttribute('href', '/tools/salary');
  });

  it('lists every tool at /tools, in job hunt order', async () => {
    window.history.pushState({}, '', '/tools');
    render(<App />);
    expect(
      screen.getByRole('heading', { name: 'Free Tools' })
    ).toBeInTheDocument();
    const items = within(await screen.findByRole('list')).getAllByRole('link');
    expect(items.map(link => link.getAttribute('href'))).toEqual([
      '/tools/resume',
      '/tools/keyword-check',
      '/tools/cover-letter',
      '/tools/salary',
    ]);
  });

  it('links the footer to /tools', () => {
    render(<App />);
    expect(
      within(screen.getByRole('contentinfo')).getByRole('link', {
        name: /Free tools/,
      })
    ).toHaveAttribute('href', '/tools');
  });

  it('links the portfolio header to the tools hub, not to each tool', () => {
    render(<App />);
    const header = screen.getByRole('banner');
    expect(
      within(header).getByRole('link', { name: 'Free Tools' })
    ).toHaveAttribute('href', '/tools');
    expect(
      within(header).queryByRole('link', { name: 'Resume Builder' })
    ).not.toBeInTheDocument();
  });

  it('links the mobile bottom nav to the tools hub', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: 'Tools' })).toHaveAttribute(
      'href',
      '/tools'
    );
  });

  describe('header logo on a tool page', () => {
    const setReferrer = (value: string) =>
      Object.defineProperty(document, 'referrer', {
        value,
        configurable: true,
      });
    afterEach(() => {
      setReferrer('');
      vi.restoreAllMocks();
    });

    it('goes back in history when the visitor came from the portfolio', () => {
      setReferrer(`${window.location.origin}/#projects`);
      const back = vi
        .spyOn(window.history, 'back')
        .mockImplementation(() => {});
      window.history.pushState({}, '', '/tools/resume');
      render(<App />);
      const link = within(screen.getByRole('banner')).getByRole('link', {
        name: 'Home',
      });
      expect(fireEvent.click(link)).toBe(false);
      expect(back).toHaveBeenCalled();
    });

    it('follows the link home when a tool was opened directly', () => {
      setReferrer('https://www.linkedin.com/');
      const back = vi
        .spyOn(window.history, 'back')
        .mockImplementation(() => {});
      window.history.pushState({}, '', '/tools/resume');
      render(<App />);
      const link = within(screen.getByRole('banner')).getByRole('link', {
        name: 'Home',
      });
      // let the click through but stop jsdom from attempting the navigation
      link.addEventListener('click', e => e.preventDefault());
      link.click();
      expect(back).not.toHaveBeenCalled();
    });

    it('follows the link home when coming from another tool', () => {
      setReferrer(`${window.location.origin}/tools/resume`);
      const back = vi
        .spyOn(window.history, 'back')
        .mockImplementation(() => {});
      window.history.pushState({}, '', '/tools/cover-letter');
      render(<App />);
      const link = within(screen.getByRole('banner')).getByRole('link', {
        name: 'Home',
      });
      link.addEventListener('click', e => e.preventDefault());
      link.click();
      expect(back).not.toHaveBeenCalled();
    });
  });

  it('serves each case study on its own page, linked from its project card', async () => {
    render(<App />);
    const links = await screen.findAllByRole(
      'link',
      { name: 'Read the case study →' },
      { timeout: 10000 }
    );
    expect(links.map(link => link.getAttribute('href'))).toEqual([
      '/case-study/saku',
      '/case-study/resume-builder',
    ]);
    // the lazy Projects chunk can take ~5s to compile on a cold full run; the test must outlast the wait
  }, 15000);

  it('serves the Saku case study with its video and a link to the web app', async () => {
    window.history.pushState({}, '', '/case-study/saku');
    render(<App />);
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'A family budget that two phones can share',
      })
    ).toBeInTheDocument();
    expect(document.querySelector('video')).toHaveAttribute(
      'src',
      '/videos/saku-promo.mp4'
    );
    expect(screen.getByRole('link', { name: /Open Saku/ })).toHaveAttribute(
      'href',
      'https://saku-aditt.vercel.app'
    );
    expect(
      screen.getByRole('link', { name: /Next case study/ })
    ).toHaveAttribute('href', '/case-study/resume-builder');
  });

  it('gives the case study a title header and no site navigation', async () => {
    window.history.pushState({}, '', '/case-study/resume-builder');
    render(<App />);
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'A resume builder that needs no server',
      })
    ).toBeInTheDocument();
    const header = screen.getByRole('banner');
    expect(within(header).getByText('Case Study')).toBeInTheDocument();
    expect(
      within(header).queryByRole('link', { name: 'Experience' })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Try the builder/ })
    ).toHaveAttribute('href', '/tools/resume');
    expect(
      within(screen.getByRole('contentinfo')).queryByRole('navigation')
    ).not.toBeInTheDocument();
  });

  it('switches the site to Indonesian and remembers it', async () => {
    render(<App />);
    await userEvent.click(
      screen.getByRole('button', { name: 'Ganti ke Bahasa Indonesia' })
    );
    const header = screen.getByRole('banner');
    expect(
      within(header).getByRole('link', { name: 'Pengalaman' })
    ).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('id');
    expect(localStorage.getItem('lang')).toBe('id');

    await userEvent.click(
      screen.getByRole('button', { name: 'Switch to English' })
    );
    expect(
      within(header).getByRole('link', { name: 'Experience' })
    ).toBeInTheDocument();
  });

  it('walks through the five steps from first discussion to production, in order', async () => {
    render(<App />);
    const title = await screen.findByRole('heading', {
      name: 'From first discussion to production',
    });
    const steps = within(title.closest('.story') as HTMLElement)
      .getAllByRole('heading', { level: 4 })
      .map(step => step.textContent);
    expect(steps).toEqual(['Discuss', 'Design', 'Build', 'Review', 'Ship']);
  });

  it('marks which project card the phone row is swiped to', async () => {
    render(<App />);
    const dots = [...(await screen.findByTestId('swipe-position')).children];
    const active = () =>
      dots.findIndex(dot => dot.getAttribute('data-active') === 'true');
    expect(active()).toBe(0);

    // sizes from a 390px phone, where the last card stops short of the left edge
    const row = document.querySelector('.projects-track') as HTMLElement;
    Object.defineProperties(row, {
      scrollWidth: { value: 1938 },
      clientWidth: { value: 390 },
    });
    fireEvent.scroll(row, { target: { scrollLeft: 320 } });
    expect(active()).toBe(1);
    fireEvent.scroll(row, { target: { scrollLeft: 1548 } });
    expect(active()).toBe(dots.length - 1);
  });

  it('lists the older projects as rows that open to their details', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(await screen.findByRole('button', { name: /Phantom/ }));
    expect(
      await screen.findByRole('link', { name: /Open project: Phantom/ })
    ).toHaveAttribute('href', 'https://phantomclub.id');
  });

  it("downloads Aditya's CV from the hero", async () => {
    render(<App />);
    // the contact section has the same button
    const hero = document.getElementById('home') as HTMLElement;
    await userEvent.click(
      within(hero).getByRole('button', { name: 'My Resume' })
    );
    await waitFor(() =>
      expect(downloadResume).toHaveBeenCalledWith(ADITYA_RESUME)
    );
  });

  it('ends on the email address, with a button that copies it, and no contact form', async () => {
    const user = userEvent.setup();
    render(<App />);
    const contact = (
      await screen.findByRole('heading', {
        name: "Let's build something together",
      })
    ).closest('section') as HTMLElement;
    expect(
      within(contact).getByRole('link', { name: ADITYA_RESUME.email })
    ).toHaveAttribute('href', `mailto:${ADITYA_RESUME.email}`);
    expect(within(contact).queryByRole('textbox')).not.toBeInTheDocument();

    await user.click(
      within(contact).getByRole('button', { name: 'Copy email' })
    );
    expect(await navigator.clipboard.readText()).toBe(ADITYA_RESUME.email);
  });
});
