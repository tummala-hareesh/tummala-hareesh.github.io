import { render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { Page } from '../App';
import { fixture } from './fixture';

const page = (resume = true) => render(<Page data={fixture} flags={{ resume }} />);

describe('page', () => {
  it('opens with the headline, identities and about', () => {
    page();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('I make tools people use.');
    expect(screen.getByText('Data scientist, Product builder')).toHaveClass('sr-only');
    expect(screen.getByText('Builder by habit.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Resume (PDF)' })).toHaveAttribute('href', '/resume.pdf');
  });

  it('has the four numbered sections in order', () => {
    page();
    const h2 = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(h2).toEqual([
      '01 Builders KPIs',
      '02 Products people use',
      '03 Always learning',
      '04 Skills, with proof',
    ]);
  });

  it('shows non-zero KPIs and says the numbers are public and dated', () => {
    page();
    const s = screen.getByRole('region', { name: '01 Builders KPIs' });
    expect(within(s).getByText('609')).toBeInTheDocument();
    expect(within(s).queryByText('pull requests in 2026')).not.toBeInTheDocument();
    expect(within(s).getByText(/as of 2026-12-02 · public activity/)).toBeInTheDocument();
    expect(within(s).getByRole('img', { name: /New public repos per year: 2019 3, 2020 0/ })).toBeInTheDocument();
    expect(within(s).getByText('Python')).toBeInTheDocument();
  });

  it('shows every project card with its links, and none for private ones', () => {
    page();
    const s = screen.getByRole('region', { name: '02 Products people use' });
    expect(within(s).getAllByRole('article')).toHaveLength(3);
    const tracker = within(s).getByRole('article', { name: /tracker/ });
    expect(within(tracker).getByRole('link', { name: /Try tracker live/ })).toHaveAttribute('href', 'https://tracker.example.com');
    expect(within(tracker).getByRole('img')).toHaveAttribute('src', '/tiles/tracker-dark-1.svg');
    const secret = within(s).getByRole('article', { name: /secret-app/ });
    expect(within(secret).queryByRole('link')).not.toBeInTheDocument();
    expect(within(secret).getByText(/Private project/)).toBeInTheDocument();
  });

  it('warns that a slow-waking demo may take a moment', () => {
    page();
    const bingo = screen.getByRole('article', { name: /bingo/ });
    expect(within(bingo).getByText(/may take about 30 s to wake/)).toBeInTheDocument();
  });

  it('lists learning with repo links only where named, and what is next', () => {
    page();
    const s = screen.getByRole('region', { name: '03 Always learning' });
    expect(within(s).getByRole('link', { name: 'LLM Zoomcamp' })).toHaveAttribute('href', 'https://github.com/ada-example/llm-zoomcamp');
    expect(within(s).queryByRole('link', { name: 'DE Zoomcamp' })).not.toBeInTheDocument();
    expect(within(s).getByText('Polars')).toBeInTheDocument();
  });

  it('backs every skill with the projects that prove it', () => {
    page();
    const s = screen.getByRole('region', { name: '04 Skills, with proof' });
    const row = within(s).getByRole('row', { name: /Backend/ });
    expect(within(row).getByRole('link', { name: 'secret-app' })).toHaveAttribute('href', '#project-secret-app');
  });

  it('has no blog, Hotjar or Google Analytics', () => {
    const { container } = page();
    expect(container.innerHTML).not.toMatch(/hotjar|googletagmanager|gtag|blog/i);
  });

  it('points to the guide and credits gitprofile', () => {
    page();
    expect(screen.getByRole('link', { name: /Read the guide/ })).toHaveAttribute('href', 'https://github.com/tummala-hareesh/profile-tiles');   // the tool, for everyone
    expect(screen.getByRole('link', { name: 'gitprofile' })).toBeInTheDocument();
  });

  it('sets the page title from the profile', () => {
    page();
    expect(document.title).toBe('Ada Example · Data scientist, Product builder');
  });

  it('passes axe', async () => {
    const { container } = page();
    const res = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(res.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });
});
