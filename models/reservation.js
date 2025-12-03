const mongoose = require('mongoose');

const ReservationSchema = new mongoose.Schema({
  reservationId: { type: String, required: true, unique: true }, // friendly id (uuid)
  table: { type: mongoose.Schema.Types.ObjectId, ref: 'Table', required: true },
  date: { type: String, required: true }, // YYYY-MM-DD
  slot: { type: String, required: true }, // slot string e.g., "18:00-19:00"
  customer: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String }
  },
  guestCount: { type: Number, required: true },
  specialRequests: { type: String },
  status: { type: String, enum: ['booked', 'cancelled'], default: 'booked' },
  cancelledAt: { type: Date, default: null },
  cancelReason: { type: String, default: null }
}, { timestamps: true });

// Prevent double booking same table on same date + slot
ReservationSchema.index({ table: 1, date: 1, slot: 1 }, { unique: true });

module.exports = mongoose.model('Reservation', ReservationSchema);
