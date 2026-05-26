const { defineConfig } = require('@playwright/test');
const { trace } = require('node:console');

module.exports = defineConfig({
  use: {
    headless: false,
    reporter: [['allure-playwright']]
  },
  projects: [
    {
      name: 'Chrome',
      use: { browserName: 'chromium', channel: 'chrome' ,trace:'on',screenshot:'on'},
    },
  ],
});