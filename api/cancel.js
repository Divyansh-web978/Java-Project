const { trains, bookings } = require('./state');

module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const pnr = (req.query && req.query.pnr) || (req.body && req.body.pnr);
  if (!pnr || !pnr.trim()) {
    return res.status(400).json({ success: false, error: 'PNR is required for cancellation.' });
  }

  const booking = bookings.find(b => b.pnrNumber === pnr.trim());
  if (!booking) {
    return res.status(404).json({ success: false, error: `No booking found for PNR: ${pnr}` });
  }

  if (booking.bookingStatus === 'CANCELLED') {
    return res.status(400).json({ success: false, error: `Booking with PNR ${pnr} is already CANCELLED.` });
  }

  // Mark cancelled
  booking.bookingStatus = 'CANCELLED';

  // Restore seats
  const train = trains.find(t => t.trainNumber === booking.train.trainNumber);
  if (train) {
    train.availableSeats = Math.min(train.totalSeats, train.availableSeats + booking.numberOfSeats);
  }

  res.status(200).json({
    success: true,
    message: `Ticket with PNR ${pnr} has been successfully CANCELLED and seats have been restored.`,
    booking
  });
};
