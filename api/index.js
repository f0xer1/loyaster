const { createServer } = require('../mock-api/create-server');
const seed = require('../mock-api/seed.json');

module.exports = createServer(seed);
