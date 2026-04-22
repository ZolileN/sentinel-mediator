const cron = require('node-cron');
const { startDrip } = require('./modules/extractor/extractor.service');

console.log('Sentinel Mediator Initializing...');

// Schedule the 'Drip' to run every 15 minutes
// This ensures data is moved throughout the day, ending the 'overnight' rush
cron.schedule('*/15 * * * *', async () => {
    const startTime = new Date().toLocaleTimeString();
    console.log(`[${startTime}] Starting Background Sync...`);
    await startDrip();
});

// Initial run on startup
startDrip();