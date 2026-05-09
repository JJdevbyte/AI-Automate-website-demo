const { test, expect } = require('@playwright/test');
const path = require('path');

const url = `file://${path.resolve(__dirname, '../index.html')}`;

test('has title and loads correctly', async ({ page }) => {
  await page.goto(url);
  await expect(page).toHaveTitle(/AI Automate/);
  
  const heroText = page.locator('h1');
  await expect(heroText).toContainText('Transform Your Business');
});

test('security headers are present', async ({ page }) => {
  await page.goto(url);
  
  const csp = await page.getAttribute('meta[http-equiv="Content-Security-Policy"]', 'content');
  expect(csp).toBeTruthy();
  expect(csp).toContain("default-src 'self'");
  
  const referrer = await page.getAttribute('meta[name="referrer"]', 'content');
  expect(referrer).toBe('strict-origin-when-cross-origin');
});

test('contact form handles submission', async ({ page }) => {
  await page.goto(url);
  
  // Fill the form
  await page.fill('#name', 'Test User');
  await page.fill('#email', 'test@example.com');
  await page.selectOption('#service', 'website');
  await page.fill('#message', 'This is a test message for security and functionality.');
  
  // Submit the form
  await page.click('button[type="submit"]');
  
  // Check for success message (ensure it was updated securely)
  const successMsg = page.locator('#form-success');
  await expect(successMsg).toBeVisible();
  await expect(successMsg).toContainText('Message sent successfully');
});

test('mobile menu toggles', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(url);
  
  const mobileMenuBtn = page.locator('#mobile-menu-btn');
  const mobileMenu = page.locator('#mobile-menu');
  
  await expect(mobileMenuBtn).toBeVisible();
  await mobileMenuBtn.click();
  await expect(mobileMenu).toBeVisible();
  await expect(mobileMenuBtn).toHaveAttribute('aria-expanded', 'true');
  });

  test('accessibility labels are present', async ({ page }) => {
  await page.goto(url);

  // Check footer social links
  const twitterLink = page.locator('a[aria-label="Follow us on Twitter"]');
  await expect(twitterLink).toBeAttached();

  const discordLink = page.locator('a[aria-label="Join our Discord"]');
  await expect(discordLink).toBeAttached();

  // Check mobile menu button label
  const menuBtn = page.locator('#mobile-menu-btn');
  await expect(menuBtn).toHaveAttribute('aria-label', 'Toggle navigation menu');
  });
