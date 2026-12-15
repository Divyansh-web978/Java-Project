const { bookings } = require('./state');

module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const { pnr } = req.query;
  if (!pnr || !pnr.trim()) {
    return res.status(400).json({ success: false, error: 'PNR parameter is required.' });
  }

  const booking = bookings.find(b => b.pnrNumber === pnr.trim());
  if (!booking) {
    return res.status(404).json({ success: false, error: `No booking found for PNR: ${pnr}` });
  }

  res.status(200).json({ success: true, booking });
};
