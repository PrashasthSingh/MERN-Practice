const mongoose = require('mongoose');

function connectDB() {
    const url = process.env.MONGOOSE_URL?.trim();
    if (!url) {
        throw new Error('Set MONGOOSE_URL in your environment or local .env file.');
    }
    if (!process.env.JWT_SECRET?.trim()) {
        throw new Error('Set JWT_SECRET before starting the authentication exercise.');
    }

    return mongoose.connect(url)
        .then(() => console.log('Database connected'))
        .catch(() => {
            console.error('Database connection failed. Check MONGOOSE_URL and database access.');
            process.exit(1);
        });
}

module.exports = connectDB;
