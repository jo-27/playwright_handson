const { Given, When, Then } = require('@cucumber/cucumber');

Given('User launches Chrome browser', async function () {
  console.log('Launching Chrome browser');
});

When('User enters {string}', async function (url) {
  console.log('Entering URL:', url);
});

Then('Page should be displayed', async function () {
  console.log('Page displayed');
});

Given('User opens shopping site', async function () {
  console.log('Opening shopping site');
});

When('User adds product to cart', async function () {
  console.log('Adding product to cart');
});

Then('Product should be added successfully', async function () {
  console.log('Product added successfully');
});