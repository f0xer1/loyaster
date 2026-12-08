// vercel.json rewrites /api/* here keeping the original URL, so routes match as locally.
// The in-memory data survives only while this function instance stays warm.
const { createServer } = require('../mock-api/create-server');
const seed = require('../mock-api/seed.json');

module.exports = createServer(seed);
