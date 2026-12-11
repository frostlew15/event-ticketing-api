# Event Ticketing System REST API

A REST API built using Node.js and Express.js for managing users, events, and event tickets.

## Features

- Manage users (Create, Read, Update, Delete).
- Manage events (Create, Read, Update, Delete).
- Manage tickets (Create, Read, Update, Delete).
- Validate user and event IDs when booking tickets.
- Prevent bookings that exceed event capacity.
- Store database records in memory.
- Restore original data from `db.json` whenever the server restarts.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- JSON
- Postman

## Project Structure

```text
event-ticketing-api/
│
├── controllers/
│   ├── userController.js
│   ├── eventController.js
│   └── ticketController.js
│
├── routes/
│   ├── userRoutes.js
│   ├── eventRoutes.js
│   └── ticketRoutes.js
│
├── database.js
├── db.json
├── server.js
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

## Installation

1. Install Node.js.
2. Clone or download this repository.
3. Open the project folder in the terminal.
4. Install dependencies:

```bash
npm install
```

## Running the Server

```bash
npm start
```

The server runs at:

`http://localhost:3000`

## API Endpoints

### Users

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/users | Get all users |
| GET | /api/users/:id | Get one user |
| POST | /api/users | Create a user |
| PUT | /api/users/:id | Update a user |
| DELETE | /api/users/:id | Delete a user |

### Events

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/events | Get all events |
| GET | /api/events/:id | Get one event |
| POST | /api/events | Create an event |
| PUT | /api/events/:id | Update an event |
| DELETE | /api/events/:id | Delete an event |

### Tickets

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tickets | Get all tickets |
| GET | /api/tickets/:id | Get one ticket |
| POST | /api/tickets | Create a ticket |
| PUT | /api/tickets/:id | Update a ticket |
| DELETE | /api/tickets/:id | Delete a ticket |

## Testing

All API endpoints can be tested using Postman.

## Database

The application loads the initial data from `db.json` into memory. Changes made through API requests are not written back to the JSON file. Restarting the server restores the original data.

## Author

Event Ticketing System REST API Project