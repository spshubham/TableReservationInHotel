const mongoose = require('mongoose');

const TableSchema = new mongoose.Schema({
  tableNumber: { type: String, required: true, unique: true }, // string to allow "A1"
  capacity: { type: Number, required: true },
  location: { type: String, enum: ['indoor', 'outdoor'], required: true },
  notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Table', TableSchema);
