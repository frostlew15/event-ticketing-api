
const db = require('../database');

// GET all tickets
const getTickets = (req, res) => {
    res.status(200).json(db.tickets);
};

// GET one ticket
const getTicketById = (req, res) => {
    const ticket = db.tickets.find(
        t => t.id === Number(req.params.id)
    );

    if (!ticket) {
        return res.status(404).json({
            message: 'Ticket not found'
        });
    }

    res.status(200).json(ticket);
};

// POST create ticket
const addTicket = (req, res) => {
    const { userId, eventId, quantity, status = 'booked' } = req.body;

    if (
        !Number.isInteger(userId) ||
        !Number.isInteger(eventId) ||
        !Number.isInteger(quantity) ||
        quantity <= 0 ||
        !['booked', 'cancelled'].includes(status)
    ) {
        return res.status(400).json({
            message: 'Valid userId, eventId, quantity and status are required'
        });
    }

    const user = db.users.find(u => u.id === userId);
    const event = db.events.find(e => e.id === eventId);

    if (!user) {
        return res.status(400).json({
            message: 'User does not exist'
        });
    }

    if (!event) {
        return res.status(400).json({
            message: 'Event does not exist'
        });
    }

    const bookedQuantity = db.tickets
        .filter(t => t.eventId === eventId && t.status === 'booked')
        .reduce((total, t) => total + t.quantity, 0);

    if (
        status === 'booked' &&
        bookedQuantity + quantity > event.capacity
    ) {
        return res.status(400).json({
            message: 'Not enough event capacity available'
        });
    }

    const newTicket = {
        id: db.tickets.length
            ? Math.max(...db.tickets.map(t => t.id)) + 1
            : 1,
        userId,
        eventId,
        quantity,
        status
    };

    db.tickets.push(newTicket);

    res.status(201).json({
        message: 'Ticket created successfully',
        ticket: newTicket
    });
};

// PUT update ticket
const updateTicket = (req, res) => {
    const ticket = db.tickets.find(
        t => t.id === Number(req.params.id)
    );

    if (!ticket) {
        return res.status(404).json({
            message: 'Ticket not found'
        });
    }

    const { userId, eventId, quantity, status } = req.body;

    if (
        !Number.isInteger(userId) ||
        !Number.isInteger(eventId) ||
        !Number.isInteger(quantity) ||
        quantity <= 0 ||
        !['booked', 'cancelled'].includes(status)
    ) {
        return res.status(400).json({
            message: 'Valid userId, eventId, quantity and status are required'
        });
    }

    const user = db.users.find(u => u.id === userId);
    const event = db.events.find(e => e.id === eventId);

    if (!user || !event) {
        return res.status(400).json({
            message: 'User or event does not exist'
        });
    }

    const otherBookedQuantity = db.tickets
        .filter(t =>
            t.eventId === eventId &&
            t.status === 'booked' &&
            t.id !== ticket.id
        )
        .reduce((total, t) => total + t.quantity, 0);

    if (
        status === 'booked' &&
        otherBookedQuantity + quantity > event.capacity
    ) {
        return res.status(400).json({
            message: 'Not enough event capacity available'
        });
    }

    ticket.userId = userId;
    ticket.eventId = eventId;
    ticket.quantity = quantity;
    ticket.status = status;

    res.status(200).json({
        message: 'Ticket updated successfully',
        ticket
    });
};

// DELETE ticket
const deleteTicket = (req, res) => {
    const index = db.tickets.findIndex(
        t => t.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: 'Ticket not found'
        });
    }

    const deletedTicket = db.tickets.splice(index, 1)[0];

    res.status(200).json({
        message: 'Ticket deleted successfully',
        ticket: deletedTicket
    });
};

module.exports = {
    getTickets,
    getTicketById,
    addTicket,
    updateTicket,
    deleteTicket
};
