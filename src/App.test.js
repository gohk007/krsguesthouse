import { render, screen } from '@testing-library/react';
import App from './App';
import AttractionsList from './components/attraction';
import { getRouteMetadata, pageMetadata } from './seoMetadata';

test('renders the guest house home page', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', {
      name: /comfortable stay near siganduru chowdeshwari temple/i,
    })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('img', { name: /krs guest house in siganduru, sagar/i })
  ).toHaveAttribute('fetchpriority', 'high');
  expect(
    document.querySelector(
      'script[src="https://cdn.matomo.cloud/krsguesthouse.matomo.cloud/container_P9mRBXJT.js"]'
    )
  ).not.toBeInTheDocument();
});

test('marks unknown routes noindex and does not canonicalize them to the homepage', () => {
  expect(getRouteMetadata('/unknown-page')).toMatchObject({
    title: 'Page Not Found | KRS Guest House',
    robots: 'noindex, follow',
    canonical: undefined,
  });
});

test('shows Vadanbailu Padmavathi Temple with its supplied image', () => {
  render(<AttractionsList />);

  expect(
    screen.getByRole('heading', {
      name: /ಶ್ರೀ ಬಳೆ ಪದ್ಮಾವತಿ ದೇವಸ್ಥಾನ/,
    })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('img', {
      name: /ಶ್ರೀ ಬಳೆ ಪದ್ಮಾವತಿ ದೇವಸ್ಥಾನ/,
    })
  ).toHaveAttribute('src', '/balepadmavathi.png');
});

test('includes route metadata for the main routed pages', () => {
  expect(getRouteMetadata('/attraction')).toMatchObject({
    language: 'kn-IN',
    imageType: 'image/png',
  });
  expect(pageMetadata['/']).toMatchObject({
    title: expect.stringContaining('KRS Guest House'),
  });
  expect(pageMetadata['/attraction']).toMatchObject({
    title: expect.stringContaining('Places to Visit'),
  });
  expect(pageMetadata['/rooms']).toMatchObject({
    title: expect.stringContaining('Family Rooms'),
  });
  expect(pageMetadata['/trip-planner']).toMatchObject({
    title: expect.stringContaining('Trip Planner'),
  });
  expect(pageMetadata['/kollur-mookambika-to-siganduru']).toMatchObject({
    title: expect.stringContaining('Kollur Mookambika'),
  });
});
