import { expect, test } from '@playwright/test';

test('publishes an installable cross-platform manifest', async ({
  request,
}) => {
  const response = await request.get('/manifest.webmanifest');
  expect(response.ok()).toBeTruthy();
  expect(response.headers()['content-type']).toContain(
    'application/manifest+json'
  );

  const manifest = await response.json();
  expect(manifest).toMatchObject({
    name: 'PulseChat',
    short_name: 'PulseChat',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#09090b',
    theme_color: '#09090b',
  });
  expect(manifest.icons).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ sizes: '192x192', purpose: 'any' }),
      expect.objectContaining({ sizes: '512x512', purpose: 'any' }),
      expect.objectContaining({ sizes: '512x512', purpose: 'maskable' }),
    ])
  );
});

test('advertises PWA and iOS installation metadata', async ({ page }) => {
  await page.goto('/sign-in');

  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute(
    'href',
    '/manifest.webmanifest'
  );
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute(
    'href',
    '/icons/apple-touch-icon.png'
  );
  await expect(
    page.locator('meta[name="apple-mobile-web-app-capable"]')
  ).toHaveAttribute('content', 'yes');
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
    'content',
    '#09090b'
  );
});

test('serves a root-scoped service worker without caching private data', async ({
  request,
}) => {
  const response = await request.get('/sw.js');
  expect(response.ok()).toBeTruthy();
  expect(response.headers()['service-worker-allowed']).toBe('/');
  expect(response.headers()['cache-control']).toContain('must-revalidate');

  const worker = await response.text();
  expect(worker).toContain("url.pathname.startsWith('/api/')");
  expect(worker).toContain("request.mode === 'navigate'");
  expect(worker).toContain('/offline.html');
});
