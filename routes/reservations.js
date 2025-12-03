const ctrl = require('../controller/reservationController');
const express = require("express");

const router = express.Router();

router.get('/available', ctrl.viewAvailableSlots);

// create a reservation (book)
router.post('/', ctrl.bookTable);

// view reservation by reservationId
router.get('/:id', ctrl.viewReservation);

// cancel reservation
router.post('/:id/cancel', ctrl.cancelReservation);

module.exports = router;