const { poolPromise } = require('../../config/database');
const { validateRSAID } = require('../validator/luhnValidator');

// Helper function to create a delay (The Throttler)
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

exports.startDrip = async () => {
    try {
        const pool = await poolPromise;
        
        // Safety Guard: Stop if the pool failed to initialize
        if (!pool) {
            console.error("Extraction aborted: Database pool is not connected.");
            return;
        }

        const result = await pool.request().query(`
            SELECT TOP 50 PatientID, IDNumber, LastUpdated 
            FROM TierNet_Prod.dbo.PatientRecords
            WHERE LastUpdated > DATEADD(hour, -1, GETDATE())
            ORDER BY LastUpdated ASC
        `);

        console.log(`Found ${result.recordset.length} records to drip.`);

        for (const record of result.recordset) {
            if (validateRSAID(record.IDNumber)) {
                console.log(`[DRIP] Validated & Pushing: ${record.IDNumber}`);
                
                // Here is where we would call our Transport module
                // await transport.sendToEdge(record);

            } else {
                console.warn(`[SKIP] Invalid ID Found: ${record.IDNumber}`);
            }

            // MANDATORY: Sleep for 500ms between records to keep CPU usage low
            await sleep(500); 
        }
        
        console.log('Drip Cycle Complete.');

    } catch (err) {
        console.error('Extraction Service Error:', err.message);
    }
};