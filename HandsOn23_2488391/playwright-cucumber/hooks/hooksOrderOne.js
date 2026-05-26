const { Before, After } = require('@cucumber/cucumber');

Before({ order: 1 }, () => {
  console.log("Before Hook - Order 1");
});

After({ order: 1 }, () => {
  console.log(" After Hook - Order 1");
});