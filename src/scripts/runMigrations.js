require('dotenv').config();

const fs = require('node:fs');
const path = require('node:path');
const sql = require('mssql');
const logger = require('../logger')
//  this must be MSSQL config, NOT Sequelize config
const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    port: Number(process.env.DB_PORT) || 1433,
    database: process.env.DB_NAME,
    options: {
        encrypt: true,
        trustServerCertificate: true
    }
};

const MIGRATIONS_DIR = path.join(__dirname, '../database/migrations');

async function runMigrations() {
    let pool;

    try {
        // connect to DB
        pool = await sql.connect(dbConfig);
        logger.info('Connected to database');

        // create migrations table if not exists
        await pool.request().query(`
            IF NOT EXISTS (
                SELECT * FROM sysobjects WHERE name='migrations' AND xtype='U'
            )
            CREATE TABLE migrations (
                id INT IDENTITY(1,1) PRIMARY KEY,
                filename NVARCHAR(255) NOT NULL UNIQUE,
                executed_at DATETIME2 NOT NULL DEFAULT GETDATE()
            )
        `);

        // get executed migrations
        const result = await pool.request().query(
            'SELECT filename FROM migrations'
        );

        const executed = new Set(
            result.recordset.map(row => row.filename)
        );

        // read migration files
        const files = fs.readdirSync(MIGRATIONS_DIR)
            .filter(f => f.endsWith('.sql'))
            .sort();

        for (const file of files) {
            if (executed.has(file)) {
                logger.info(`Skipping ${file}`);
                continue;
            }

            logger.info(`Running ${file}`);

            const sqlContent = fs.readFileSync(
                path.join(MIGRATIONS_DIR, file),
                'utf8'
            );

            await pool.request().batch(sqlContent);

            await pool.request()
                .input('filename', sql.NVarChar, file)
                .query('INSERT INTO migrations (filename) VALUES (@filename)');

            logger.info(`Completed ${file}`);
        }

        logger.info('All migrations completed successfully');
    } catch (err) {
        logger.error('Migration failed:', err);
        process.exit(1);
    } finally {
        if (pool) {
            await pool.close();
        }
    }
}

runMigrations();
