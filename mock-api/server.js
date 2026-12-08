// Local entry point: `npm run start:api`.
const { createServer } = require('./create-server');
const seed = require('./seed.json');

const port = Number(process.env.PORT) || 3001;

createServer(seed).listen(port, () => {
  console.log(`Mock API listening on http://localhost:${port}/api`);
});
