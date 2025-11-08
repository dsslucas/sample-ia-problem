const express = require('express');
const router = express.Router();
const whatsappService = require('../services/whatsapp');

router.get("/webhook", whatsappService.validateWhatsAppWebhook);
router.post("/webhook", whatsappService.receiveWebhookMessage);