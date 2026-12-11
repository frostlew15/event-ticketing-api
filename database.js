
const fs = require('fs');
const path = require('path');

// Load the original JSON database into memory
const databasePath = path.join(__dirname, 'db.json');

const db = JSON.parse(
    fs.readFileSync(databasePath, 'utf8')
);

// Export the in-memory database
module.exports = db;
