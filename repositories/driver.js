const db = require('./base');

async function findByPhone(phone) {
  return db.query('SELECT * FROM drivers WHERE phone = $1', [phone]);
}

async function updateAvailability(phone, available) {
  return db.query('UPDATE drivers SET available = $1 WHERE phone = $2', [available, phone]);
}

module.exports = { findByPhone, updateAvailability };
