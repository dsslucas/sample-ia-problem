const db = require('./base');

async function findDeliveriesByDate(date) { 
    return db.query('SELECT * FROM deliveries WHERE scheduled_date = $1', [date]);
}

async function updateStatus(id, status) { 
    return db.query('UPDATE deliveries SET status = ? WHERE id = ? ', [status, id]);
}

module.exports = { findDeliveriesByDate, updateStatus };
