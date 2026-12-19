const config = require('./src/config');
const { createApp } = require('./src/app');

createApp().listen(config.port, () => {
  console.log(`Petty Cash & Liquidation System running at http://localhost:${config.port}`);
});
