# Local database setup

Use Node.js 22 or newer. From either Day5 folder, Day11 or Day12, install dependencies with `npm ci` and copy `.env.example` to `.env` if you do not already have one. Run commands from the exercise directory.

- Start MongoDB locally or set MONGOOSE_URL to your own connection string.
- For Day11 and Day12, generate a different JWT_SECRET for each exercise with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. Paste the result into your local .env only.
- Start the exercise with `node server.js`. Day10's routing example does not require a database.

Never commit credentials. Replace previously published database credentials at the provider and replace old JWT secrets before running these examples. Older tokens will need to be issued again.
