const mongoose = require('mongoose');
const { existsSync } = require('node:fs');
const { join } = require('node:path');

function connectToDB() {
    const envFile = join(__dirname, '../../.env');
    if (!process.env.MONGOOSE_URL && existsSync(envFile)) {
        process.loadEnvFile(envFile);
    }

    const url = process.env.MONGOOSE_URL?.trim();
    if (!url) {
        throw new Error('Set MONGOOSE_URL in your environment or local .env file.');
    }

    return mongoose.connect(url)
        .then(() => console.log('Database connected'))
        .catch(() => {
            console.error('Database connection failed. Check MONGOOSE_URL and database access.');
            process.exit(1);
        });
}

module.exports = connectToDB;
