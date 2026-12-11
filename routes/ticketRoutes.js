
const express = require('express');
const router = express.Router();

const {
    getTickets,
    getTicketById,
    addTicket,
    updateTicket,
    deleteTicket
} = require('../controllers/ticketController');

// GET all tickets
router.get('/', getTickets);

// GET one ticket
router.get('/:id', getTicketById);

// POST create ticket
router.post('/', addTicket);

// PUT update ticket
router.put('/:id', updateTicket);

// DELETE ticket
router.delete('/:id', deleteTicket);

module.exports = router;
