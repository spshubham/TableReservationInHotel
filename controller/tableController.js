const Table = require('../models/table');

// Create new table
exports.createTables = async (req, res) => {
  const { tableNumber, capacity, location, notes } = req.body;
  if (!tableNumber || !capacity || !location) {
    return res.status(400).json({ error: 'tableNumber, capacity and location are required' });
  }
  const table = new Table({ tableNumber, capacity, location, notes });
  await table.save();
  res.status(201).json({ data: table });
};

// List all tables
exports.listTables = async (req, res) => {
  const tables = await Table.find().sort({ tableNumber: 1 });
  res.json({ data: tables });
};
