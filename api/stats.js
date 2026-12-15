const { trains, bookings } = require('./state');

module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const totalTrains = trains.length;
  let totalSeats = 0;
  let availableSeats = 0;

  trains.forEach(t => {
    totalSeats += t.totalSeats;
    availableSeats += t.availableSeats;
  });

  const totalBookings = bookings.length;
  const confirmedBookings = bookings.filter(b => b.bookingStatus === 'CONFIRMED').length;
  const cancelledBookings = bookings.filter(b => b.bookingStatus === 'CANCELLED').length;

  res.status(200).json({
    totalTrains,
    totalSeats,
    availableSeats,
    bookedSeats: totalSeats - availableSeats,
    totalBookings,
    confirmedBookings,
    cancelledBookings
  });
};
