const express = require('express');
const router = express.Router();
const driverService = require('../services/driver');

router.post('/driver/notify-availability', driverService.notifyAvailability);

module.exports = router;
