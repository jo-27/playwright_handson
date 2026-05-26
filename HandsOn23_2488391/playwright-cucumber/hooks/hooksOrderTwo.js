const { Before, After } = require('@cucumber/cucumber');

Before({ order: 2 }, () => {
  console.log(" Before Hook - Order 2");
});

After({ order: 2 }, () => {
  console.log(" After Hook - Order 2");
});