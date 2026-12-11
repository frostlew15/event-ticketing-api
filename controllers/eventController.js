
const db = require('../database');

// GET all events
const getEvents = (req, res) => {
    res.status(200).json(db.events);
};

// GET one event
const getEventById = (req, res) => {
    const event = db.events.find(
        e => e.id === Number(req.params.id)
    );

    if (!event) {
        return res.status(404).json({
            message: 'Event not found'
        });
    }

    res.status(200).json(event);
};

// POST create event
const addEvent = (req, res) => {
    const { title, venue, date, price, capacity } = req.body;

    if (
        typeof title !== 'string' || !title.trim() ||
        typeof venue !== 'string' || !venue.trim() ||
        typeof date !== 'string' || !date.trim() ||
        typeof price !== 'number' || !Number.isFinite(price) || price < 0 ||
        !Number.isInteger(capacity) || capacity <= 0
    ) {
        return res.status(400).json({
            message: 'Valid title, venue, date, price and capacity are required'
        });
    }

    const newEvent = {
        id: db.events.length
            ? Math.max(...db.events.map(e => e.id)) + 1
            : 1,
        title: title.trim(),
        venue: venue.trim(),
        date,
        price,
        capacity
    };

    db.events.push(newEvent);

    res.status(201).json({
        message: 'Event created successfully',
        event: newEvent
    });
};

// PUT update event
const updateEvent = (req, res) => {
    const event = db.events.find(
        e => e.id === Number(req.params.id)
    );

    if (!event) {
        return res.status(404).json({
            message: 'Event not found'
        });
    }

    const { title, venue, date, price, capacity } = req.body;

    if (
        typeof title !== 'string' || !title.trim() ||
        typeof venue !== 'string' || !venue.trim() ||
        typeof date !== 'string' || !date.trim() ||
        typeof price !== 'number' || !Number.isFinite(price) || price < 0 ||
        !Number.isInteger(capacity) || capacity <= 0
    ) {
        return res.status(400).json({
            message: 'Valid title, venue, date, price and capacity are required'
        });
    }

    const bookedTickets = db.tickets
        .filter(t => t.eventId === event.id && t.status === 'booked')
        .reduce((total, ticket) => total + ticket.quantity, 0);

    if (capacity < bookedTickets) {
        return res.status(400).json({
            message: 'Capacity cannot be less than existing bookings'
        });
    }

    event.title = title.trim();
    event.venue = venue.trim();
    event.date = date;
    event.price = price;
    event.capacity = capacity;

    res.status(200).json({
        message: 'Event updated successfully',
        event
    });
};

// DELETE event
const deleteEvent = (req, res) => {
    const index = db.events.findIndex(
        e => e.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: 'Event not found'
        });
    }

    const hasTickets = db.tickets.some(
        t => t.eventId === Number(req.params.id)
    );

    if (hasTickets) {
        return res.status(400).json({
            message: 'Cannot delete an event with existing tickets'
        });
    }

    const deletedEvent = db.events.splice(index, 1)[0];

    res.status(200).json({
        message: 'Event deleted successfully',
        event: deletedEvent
    });
};

module.exports = {
    getEvents,
    getEventById,
    addEvent,
    updateEvent,
    deleteEvent
};
