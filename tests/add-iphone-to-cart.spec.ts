import { test, expect } from '@playwright/test';

// Test: Login, add iPhone X to cart, and verify cart

test('Login and add iPhone X to cart', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/', {
    waitUntil: 'networkidle'
  });

  // Fill in login credentials (using demo credentials)
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'learning');
  await page.click('#signInBtn');

  // Wait for login to complete
  await page.waitForLoadState('networkidle');

  // Wait for navigation to shop page
  await page.waitForURL('**/angularpractice/shop');

  // Wait for products to load and find the iPhone X card
  await page.waitForSelector('.card.h-100');
  const productCards = page.locator('.card.h-100');
  
  // Find and click the Add button for iPhone X
  const addButtons = page.locator('.card-footer button');
  const productTitles = page.locator('.card-title a');
  const productCount = await productTitles.count();
  
  let found = false;
  for (let i = 0; i < productCount; i++) {
    const title = await productTitles.nth(i).textContent();
    if (title && title.toLowerCase().includes('iphone')) {
      await addButtons.nth(i).click();
      found = true;
      break;
    }
  }
  expect(found).toBeTruthy();

  // Wait for cart button to be visible and click it
  await page.waitForSelector('a.nav-link.btn.btn-primary');
  await page.click('a.nav-link.btn.btn-primary');

  // Wait for cart page to load
  await page.waitForLoadState('networkidle');

  // Verify product in cart
  await page.waitForSelector('.media');
  const cartItems = page.locator('.media-heading a');
  const cartItemCount = await cartItems.count();
  
  let foundInCart = false;
  for (let i = 0; i < cartItemCount; i++) {
    const itemText = await cartItems.nth(i).textContent();
    if (itemText && itemText.toLowerCase().includes('iphone')) {
      foundInCart = true;
      break;
    }
  }
  expect(foundInCart).toBeTruthy();

  // Click checkout
  await page.click('button.btn.btn-success');
});
