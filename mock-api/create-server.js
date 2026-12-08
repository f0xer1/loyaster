// Mock REST API for the underwriter workspace.
//
// json-server provides CRUD, filtering (?field=value), full-text search (?q=),
// sorting (?_sort=&_order=) and paging (?_page=&_limit=, X-Total-Count header).
// This file adds what json-server lacks: a mock auth check, artificial latency,
// a uniqueness endpoint for the policy form and a way to force a server error.
//
// The database lives in memory and starts from a deep copy of the seed on every
// process start, so nothing is written to disk.

const jsonServer = require('json-server');

const DEFAULT_DELAY_MS = [300, 600];
const TOKEN_PATTERN = /^Bearer mock-(underwriter|viewer)$/;
const FAILURE_PREFIX = 'FAIL-';

function createServer(seed, { delayMs = DEFAULT_DELAY_MS } = {}) {
  const router = jsonServer.router(structuredClone(seed));
  const db = router.db;
  const api = jsonServer.create();

  // jsonServer.defaults() is not used: it serves a static folder (json-server's
  // own home page or ./public) and enables CORS, neither of which is wanted here.
  api.use(noStore);
  api.use(jsonServer.bodyParser);
  api.use(latency(delayMs));
  api.use(mockAuth);

  api.get('/me', (req, res) => {
    const openTasks = db.get('workQueue').filter({ queue: 'assigned' }).size().value();
    res.json({ ...db.get('me').value(), role: req.role, openTasks });
  });

  // The assignment names the endpoint "check-unique"; the PDF line break also
  // allows reading it as "checkunique", so both paths are served.
  api.get(['/policies/check-unique', '/policies/checkunique'], (req, res) => {
    const policyNo = normalizePolicyNo(req.query.policyNo);
    const excludeId = Number(req.query.excludeId);
    res.json({ policyNo, unique: !isPolicyNoTaken(db, policyNo, excludeId) });
  });

  api.post('/policies', validatePolicy(db));
  api.patch('/policies/:id', validatePolicy(db));

  api.use(router);

  const app = jsonServer.create();
  app.use('/api', api);
  return app;
}

function noStore(req, res, next) {
  res.set('Cache-Control', 'no-store');
  next();
}

function latency([min, max]) {
  return (req, res, next) => {
    setTimeout(next, min + Math.random() * (max - min));
  };
}

function mockAuth(req, res, next) {
  const match = TOKEN_PATTERN.exec(req.get('Authorization') ?? '');
  if (!match) {
    res.status(401).json({ code: 'UNAUTHORIZED', message: 'Missing or invalid mock token.' });
    return;
  }
  req.role = match[1];
  if (req.method !== 'GET' && req.role !== 'underwriter') {
    res.status(403).json({ code: 'FORBIDDEN', message: 'Your role cannot modify data.' });
    return;
  }
  next();
}

function validatePolicy(db) {
  return (req, res, next) => {
    const body = req.body ?? {};
    if (typeof body.policyNo !== 'string') {
      next();
      return;
    }
    body.policyNo = normalizePolicyNo(body.policyNo);
    if (body.policyNo.startsWith(FAILURE_PREFIX)) {
      res.status(500).json({ code: 'SIMULATED_FAILURE', message: 'Simulated server failure.' });
      return;
    }
    if (isPolicyNoTaken(db, body.policyNo, Number(req.params.id))) {
      res.status(409).json({ code: 'POLICY_NO_TAKEN', message: 'Policy number already exists.' });
      return;
    }
    next();
  };
}

function normalizePolicyNo(value) {
  return String(value ?? '')
    .trim()
    .toUpperCase();
}

function isPolicyNoTaken(db, policyNo, excludeId) {
  return db
    .get('policies')
    .some((policy) => policy.policyNo.toUpperCase() === policyNo && policy.id !== excludeId)
    .value();
}

module.exports = { createServer };
