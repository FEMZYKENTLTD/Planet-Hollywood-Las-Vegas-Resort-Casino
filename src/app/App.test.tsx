import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { pageSlugFromPath, pathFor } from '../lib/paths';
import { business } from '../data/business';

beforeEach(() => {
  window.history.replaceState({}, '', '/');
});

describe('visitor guide pages', () => {
  it('presents a clear proposed-site identity and the verified contact route', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: /the strip/i })).toBeInTheDocument();
    expect(screen.getByText(/independent concept/i)).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: new RegExp(business.phoneDisplay.replace(/[()]/g, '\\$&')) }).length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /open in google maps/i })).toHaveAttribute('href', business.mapsDirections);
    expect(document.querySelector('form')).toBeNull();
  });

  it('wires each primary navigation item to a real page shell and marks off-site handoffs', () => {
    render(<App />);
    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });
    const labels = ['Overview', 'Stay & arrival', 'Amenities', 'Photos', 'Location & contact'];
    const slugs = ['', 'stay', 'resort', 'photos', 'visit'];

    labels.forEach((label, index) => {
      expect(within(navigation).getByRole('link', { name: label })).toHaveAttribute('href', pathFor(slugs[index] ?? ''));
    });

    const officialLink = screen.getAllByRole('link', { name: /official site/i })[0];
    expect(officialLink).toHaveAttribute('target', '_blank');
    expect(officialLink).toHaveAttribute('rel', 'noreferrer noopener');
  });

  it('opens and dismisses the responsive navigation with its button and Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    const toggle = screen.getByRole('button', { name: 'Open navigation menu' });
    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(navigation).toHaveClass('is-open');

    await user.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('renders the amenities page from its clean static route', () => {
    window.history.replaceState({}, '', '/resort/');
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: /the resort, at a glance/i })).toBeInTheDocument();
    expect(screen.getByText('Outdoor pool')).toBeInTheDocument();
    expect(screen.getByText('Paid Wi-Fi')).toBeInTheDocument();
    expect(screen.getByText('Paid parking')).toBeInTheDocument();
  });

  it('shows source-labeled Maps photography on the gallery route', () => {
    window.history.replaceState({}, '', '/photos/');
    render(<App />);

    const main = screen.getByRole('main');
    expect(within(main).getByRole('heading', { level: 1, name: /a look from the listing/i })).toBeInTheDocument();
    expect(within(main).getAllByRole('img', { name: /google maps/i })).toHaveLength(4);
    expect(within(main).getAllByRole('link', { name: /open the google maps listing that supplied this photo/i })).toHaveLength(4);
  });

  it('uses a Google Maps directions URL that resolves to the exact listing and address', () => {
    const directions = new URL(business.mapsDirections);
    expect(directions.hostname).toBe('www.google.com');
    expect(directions.pathname).toBe('/maps/dir/');
    expect(directions.searchParams.get('destination')).toBe(`${business.name}, ${business.address}`);
  });

  it('states that general opening hours were not shown and provides arrival times', () => {
    window.history.replaceState({}, '', '/visit/');
    render(<App />);

    expect(screen.getByText(/not shown in the fetched listing/i)).toBeInTheDocument();
    expect(screen.getByText(/check-in 4:00 PM/i)).toBeInTheDocument();
    expect(screen.getByText(/check-out 11:00 AM/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^open directions$/i })).toHaveAttribute('href', business.mapsDirections);
  });
});

describe('static route helpers', () => {
  it('keeps local routes and the GitHub Pages project prefix intact', () => {
    expect(pathFor('stay', '/')).toBe('/stay/');
    expect(pathFor('stay', '/Planet-Hollywood-Las-Vegas-Resort-Casino/')).toBe('/Planet-Hollywood-Las-Vegas-Resort-Casino/stay/');
    expect(pathSlug('/Planet-Hollywood-Las-Vegas-Resort-Casino/stay/', '/Planet-Hollywood-Las-Vegas-Resort-Casino/')).toBe('stay');
    expect(pageSlugFromPath('/Planet-Hollywood-Las-Vegas-Resort-Casino/', '/Planet-Hollywood-Las-Vegas-Resort-Casino/')).toBe('');
  });
});

function pathSlug(pathname: string, baseUrl: string) {
  return pageSlugFromPath(pathname, baseUrl);
}
