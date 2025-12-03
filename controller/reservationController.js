const Reservation = require('../models/reservation');
const Table = require('../models/table');
const { v4: uuidv4 } = require('uuid');

const SLOTS = [
  "12:00-13:00",
  "13:00-14:00",
  "14:00-15:00",
  "18:00-19:00",
  "19:00-20:00",
  "20:00-21:00"
];

// default cancellation hours (can be read from env)
const CANCELLATION_DEADLINE_HOURS = Number(process.env.CANCELLATION_DEADLINE_HOURS || 2);

// helper to parse start time from slot string and a date "YYYY-MM-DD"
function slotStartDateTime(dateStr, slot) {
  // slot e.g. "18:00-19:00"
  const start = slot.split('-')[0];
  // combine and create Date in local timezone
  return new Date(`${dateStr}T${start}:00`);
}

// 2. View available slots for a date
exports.viewAvailableSlots = async (req, res) => {
  const { date } = req.query;
  if (!date) return res.status(400).json({ error: 'date query param is required (YYYY-MM-DD)' });

  // fetch tables and reservations for date
  const tables = await Table.find().lean();
  const reservations = await Reservation.find({ date, status: 'booked' }).lean();

  // map reservations by slot -> set of table ids
  const takenMap = {};
  for (const r of reservations) {
    takenMap[r.slot] = takenMap[r.slot] || new Set();
    takenMap[r.slot].add(String(r.table));
  }

  // for each slot, list available tables
  const result = SLOTS.map(slot => {
    const takenSet = takenMap[slot] || new Set();
    const availableTables = tables.filter(t => !takenSet.has(String(t._id)));
    return { slot, availableTables };
  });

  res.json({ date, slots: result });
};

// 3. Book table
exports.bookTable = async (req, res) => {
  const { tableId, date, slot, customer, guestCount, specialRequests } = req.body;
  if (!tableId || !date || !slot || !customer || !customer.name || !customer.phone || !guestCount) {
    return res.status(400).json({ error: 'tableId, date, slot, customer{name,phone}, guestCount are required' });
  }
  if (!SLOTS.includes(slot)) return res.status(400).json({ error: 'invalid slot' });

  // validate table exists and capacity
  const table = await Table.findById(tableId);
  if (!table) return res.status(404).json({ error: 'table not found' });
  if (guestCount > table.capacity) {
    return res.status(400).json({ error: `guestCount exceeds table capacity (${table.capacity})` });
  }

  // check double booking (unique index will also protect)
  const existing = await Reservation.findOne({ table: tableId, date, slot, status: 'booked' });
  if (existing) return res.status(409).json({ error: 'table is already booked for this slot' });

  // create reservation
  const reservation = new Reservation({
    reservationId: uuidv4(),
    table: table._id,
    date,
    slot,
    customer,
    guestCount,
    specialRequests
  });

  try {
    await reservation.save();
  } catch (err) {
    // handle duplicate key if race condition
    if (err.code === 11000) {
      return res.status(409).json({ error: 'table already booked for this slot (race condition)' });
    }
    throw err;
  }

  // populate table info for response
  await reservation.populate('table').execPopulate();
  res.status(201).json({ data: reservation });
};

// 4. View reservation
exports.viewReservation = async (req, res) => {
  const { id } = req.params; // reservationId
  const reservation = await Reservation.findOne({ reservationId: id }).populate('table').lean();
  if (!reservation) return res.status(404).json({ error: 'reservation not found' });
  res.json({ data: reservation });
};

// 5. Cancel reservation
exports.cancelReservation = async (req, res) => {
  const { id } = req.params; // reservationId
  const { reason } = req.body;

  const reservation = await Reservation.findOne({ reservationId: id }).populate('table');
  if (!reservation) return res.status(404).json({ error: 'reservation not found' });
  if (reservation.status === 'cancelled') return res.status(400).json({ error: 'reservation already cancelled' });

  // compute slot start datetime
  const startDT = slotStartDateTime(reservation.date, reservation.slot);
  const now = new Date();

  const hoursDiff = (startDT - now) / (1000 * 60 * 60);
  if (hoursDiff < CANCELLATION_DEADLINE_HOURS) {
    return res.status(403).json({ error: `cancellations must be made at least ${CANCELLATION_DEADLINE_HOURS} hours before slot start` });
  }

  reservation.status = 'cancelled';
  reservation.cancelledAt = new Date();
  reservation.cancelReason = reason || null;
  await reservation.save();

  res.json({ message: 'reservation cancelled', data: reservation });
};
