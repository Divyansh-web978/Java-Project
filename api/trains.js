const { trains } = require('./state');

module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const { source, destination } = req.query;
  const src = (source || '').trim().toLowerCase();
  const dest = (destination || '').trim().toLowerCase();

  let results = trains;
  if (src || dest) {
    results = trains.filter(t => {
      const matchSrc = !src || t.source.toLowerCase().includes(src);
      const matchDest = !dest || t.destination.toLowerCase().includes(dest);
      return matchSrc && matchDest;
    });
  }

  res.status(200).json(results);
};
