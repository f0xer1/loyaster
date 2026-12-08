// Vercel serverless entry. vercel.json rewrites every /api/* request here; the
// original URL is kept, so the Express app sees /api/... as it does locally.
//
// The in-memory database lives as long as the function instance: data added in
// the demo survives while the instance is warm and resets after it is recycled.
const { createServer } = require('../mock-api/create-server');
const seed = require('../mock-api/seed.json');

module.exports = createServer(seed);
