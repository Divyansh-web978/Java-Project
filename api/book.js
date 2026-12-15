const { trains, bookings, generatePNR } = require('./state');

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

  try {
    const { trainNumber, passengers } = req.body || {};

    if (!trainNumber) {
      return res.status(400).json({ success: false, error: 'Train number is required.' });
    }

    if (!passengers || !Array.isArray(passengers) || passengers.length === 0) {
      return res.status(400).json({ success: false, error: 'At least one passenger must be provided.' });
    }

    const train = trains.find(t => t.trainNumber === String(trainNumber).trim());
    if (!train) {
      return res.status(404).json({ success: false, error: `Train number ${trainNumber} not found.` });
    }

    // Validate passengers
    for (let i = 0; i < passengers.length; i++) {
      const p = passengers[i];
      if (!p.name || !p.name.trim()) {
        return res.status(400).json({ success: false, error: `Passenger #${i + 1} name cannot be blank.` });
      }
      const age = parseInt(p.age);
      if (isNaN(age) || age <= 0 || age > 120) {
        return res.status(400).json({ success: false, error: `Passenger #${i + 1} age must be between 1 and 120.` });
      }
    }

    const requestedSeats = passengers.length;
    if (requestedSeats > train.availableSeats) {
      return res.status(400).json({
        success: false,
        error: `Insufficient seats available! Requested: ${requestedSeats}, Available: ${train.availableSeats}.`
      });
    }

    // Decrement seats
    train.availableSeats -= requestedSeats;

    const totalFare = train.farePerPassenger * requestedSeats;
    const pnr = generatePNR();
    const now = new Date();
    const dateStr = now.toISOString().replace('T', ' ').substring(0, 16);

    const booking = {
      pnrNumber: pnr,
      bookingStatus: 'CONFIRMED',
      bookingDate: dateStr,
      numberOfSeats: requestedSeats,
      totalFare,
      train: { ...train },
      passengers: passengers.map(p => ({
        name: p.name.trim(),
        age: parseInt(p.age),
        gender: p.gender || 'Other'
      }))
    };

    bookings.push(booking);

    res.status(200).json({
      success: true,
      message: 'Ticket booked successfully!',
      pnr,
      booking
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message || 'Internal server error' });
  }
};
