const express = require('express');
const app = express();

app.use(express.json());

// Manual CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.header('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200); // short-circuit preflight
  }
  next();
});

let entries = [];

// Add a new entry
app.post('/entries', (req, res) => {
  const entry = req.body;
  entries.unshift(entry);
  res.status(201).json(entry);
});

// Get all entries
app.get('/entries', (req, res) => res.json(entries));

// Get summary grouped by contract
app.get('/summary', (req, res) => {
  const summary = {};
  entries.forEach(e => {
    summary[e.contract] = (summary[e.contract] || 0) + 1;
  });
  res.json(summary);
});

app.listen(3000, () => console.log('Server running on port 3000'));
