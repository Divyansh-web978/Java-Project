// In-memory persistent state for Vercel deployment
const trains = [
  { trainNumber: "12011", trainName: "Kalka Shatabdi Express", source: "Delhi", destination: "Chandigarh", departureTime: "07:40", arrivalTime: "11:05", farePerPassenger: 650.0, totalSeats: 75, availableSeats: 75 },
  { trainNumber: "12012", trainName: "Kalka Shatabdi Express", source: "Chandigarh", destination: "Delhi", departureTime: "18:23", arrivalTime: "21:55", farePerPassenger: 650.0, totalSeats: 75, availableSeats: 75 },
  { trainNumber: "12004", trainName: "Lucknow Shatabdi Express", source: "Delhi", destination: "Lucknow", departureTime: "06:10", arrivalTime: "12:40", farePerPassenger: 850.0, totalSeats: 60, availableSeats: 60 },
  { trainNumber: "12003", trainName: "Lucknow Shatabdi Express", source: "Lucknow", destination: "Delhi", departureTime: "15:30", arrivalTime: "22:15", farePerPassenger: 850.0, totalSeats: 60, availableSeats: 60 },
  { trainNumber: "12056", trainName: "Jan Shatabdi Express", source: "Chandigarh", destination: "Amritsar", departureTime: "06:50", arrivalTime: "11:05", farePerPassenger: 420.0, totalSeats: 50, availableSeats: 50 },
  { trainNumber: "12055", trainName: "Jan Shatabdi Express", source: "Amritsar", destination: "Chandigarh", departureTime: "15:15", arrivalTime: "19:35", farePerPassenger: 420.0, totalSeats: 50, availableSeats: 50 },
  { trainNumber: "12414", trainName: "Pooja Superfast Express", source: "Delhi", destination: "Jaipur", departureTime: "04:30", arrivalTime: "09:40", farePerPassenger: 510.0, totalSeats: 80, availableSeats: 80 },
  { trainNumber: "12413", trainName: "Pooja Superfast Express", source: "Jaipur", destination: "Delhi", departureTime: "16:10", arrivalTime: "21:30", farePerPassenger: 510.0, totalSeats: 80, availableSeats: 80 },
  { trainNumber: "12460", trainName: "Amritsar Intercity", source: "Amritsar", destination: "Delhi", departureTime: "06:15", arrivalTime: "14:15", farePerPassenger: 490.0, totalSeats: 70, availableSeats: 70 },
  { trainNumber: "22436", trainName: "Vande Bharat Express", source: "Delhi", destination: "Varanasi", departureTime: "06:00", arrivalTime: "14:00", farePerPassenger: 1450.0, totalSeats: 45, availableSeats: 45 }
];

let bookings = [];

function generatePNR() {
  let pnr;
  do {
    const prefix = 60 + Math.floor(Math.random() * 30);
    const suffix = 10000000 + Math.floor(Math.random() * 90000000);
    pnr = `${prefix}${suffix}`;
  } while (bookings.some(b => b.pnrNumber === pnr));
  return pnr;
}

module.exports = { trains, bookings, generatePNR };
