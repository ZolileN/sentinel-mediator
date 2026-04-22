const sql = require('mssql');
require('dotenv').config();

const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER, 
    database: process.env.DB_NAME,
    port: 1433, // Explicitly set this
    options: {
        encrypt: true, 
        trustServerCertificate: true, // MUST be true for local dev
        enableArithAbort: true,
        instanceName: '' // Leave empty unless using a named instance
    },
    pool: {
        max: 10,
        min: 0,
        idleTimeoutMillis: 30000
    }
};
const poolPromise = new sql.ConnectionPool(dbConfig)
    .connect()
    .then(pool => {
        console.log('Connected to Tier.Net Database');
        return pool;
    })
    .catch(err => console.log('Database Connection Failed: ', err));

module.exports = { sql, poolPromise };
