import { test, expect } from '@playwright/test';

test('saucedemo login test', { tag: '@regression' }, async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');    
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});

test('saucedemo login test with invalid credentials', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');    
  await page.fill('#user-name', 'invalid_user');
  await page.fill('#password', 'invalid_password');
  await page.click('#login-button');
  await expect(page.locator('.error-message-container')).toHaveText('Epic sadface: Username and password do not match any user in this service');
});

test('saucedemo login test with empty credentials', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');    
  await page.click('#login-button');
  await expect(page.locator('.error-message-container')).toHaveText('Epic sadface: Username is required');
}); 

test('AddToCart', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.click('#add-to-cart-sauce-labs-backpack');
  await page.click('.shopping_cart_link');
  await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
})  


test('RemoveFromCart', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');  
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.click('#add-to-cart-sauce-labs-backpack');
  await page.click('.shopping_cart_link');
  await page.click('.cart_item .btn_secondary');
  await expect(page.locator('.cart_item')).toHaveCount(0);
}); 

test('Checkout', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');  
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.click('#add-to-cart-sauce-labs-backpack');
  await page.click('.shopping_cart_link');  

  await page.click('#checkout');
  await page.fill('#first-name', 'John');
  await page.fill('#last-name', 'Doe'); 

  await page.fill('#postal-code', '12345');
  await page.click('#continue');
  await expect(page.locator('.summary_info')).toHaveText(/Payment Information/);   
});

test('Checkout setup before entering fields', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');  
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.click('#add-to-cart-sauce-labs-backpack');
  await page.click('.shopping_cart_link');    
})

test('Checkout with empty fields', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');  
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.click('#add-to-cart-sauce-labs-backpack');
  await page.click('.shopping_cart_link');  
  await page.click('#checkout');
  await page.click('#continue');
  await expect(page.locator('.error-message-container')).toHaveText('Error: First Name is required');
})

test('Checkout setup with empty last name 1', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');  
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.click('#add-to-cart-sauce-labs-backpack');
  await page.click('.shopping_cart_link');    
})

test('Checkout setup with empty last name 2', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');  
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.click('#add-to-cart-sauce-labs-backpack');
  await page.click('.shopping_cart_link');
})

test('Checkout setup with empty last name 3', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');  
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.click('#add-to-cart-sauce-labs-backpack');
  await page.click('.shopping_cart_link');    
})


test('Checkout setup with empty last name 4', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');  
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.click('#add-to-cart-sauce-labs-backpack');
  await page.click('.shopping_cart_link');  
})

