const express = require('express');
const router = express.Router();
const driverService = require('../services/driver');
const deliveryService = require('../services/delivery')

router.post('/delivery/assign-and-send', driverService.assignAndSeed);
router.get('/delivery/status', deliveryService.statusDeliveries);
