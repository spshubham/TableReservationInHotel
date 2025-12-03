const Table = require("../models/table");
const Reservations = require("../models/reservation");
const {TIME_SLOTS} = require("../utils/timeSlots");
console.log(TIME_SLOTS)
exports.getSlots = async (req, res) => {
  try {
    let {date} = req.query;
    const reservations = Reservations.find({date})
    const table = await Table.find({isActive : true});

    let data = [];
    console.log(table)

    TIME_SLOTS.forEach(slot =>{
        let bookedTables = reservations.filter(s =>s.slot==slot).map(
            s =>s.tableId
        )
        let availableTables = table.filter(t=>
            !bookedTables.includes(t._id)
        )
        data.push({slot,availableTables})
    })


    res.status(200).json({
      success: true,
      message: "Slots fetched successfully",
      data: data
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};