const axios = require('axios');
const { WHATSAPP_PHONE_ID, WHATSAPP_TOKEN, VERIFY_TOKEN } = require('../config/env');

async function receiveWebhookMessage (req){
  const entry = req.body.entry?.[0];
  const changes = entry?.changes?.[0];
  const message = changes?.value?.messages?.[0];

  if (message) {
    const from = message.from;
    const text = message.text?.body?.trim().toUpperCase();

    const driver = drivers.find(d => d.phone === from);

    if (driver) {
      if (text === 'YES') driver.available = true;
      if (text === 'NO') driver.available = false;

      if (text.startsWith('DELIVERED')) {
        const id = text.split(' ')[1];
        const del = deliveries.find(d => d.id === id);
        if (del) del.status = 'delivered';
      }
      if (text.startsWith('NOT_DELIVERED')) {
        const id = text.split(' ')[1];
        const del = deliveries.find(d => d.id === id);
        if (del) del.status = 'not_delivered';
      }
    }

    await sendWhatsAppText(from, 'Received message, Thank you!');
  }

  res.sendStatus(200);
}

async function sendWhatsAppText(to, message) {
  const url = `https://graph.facebook.com/v20.0/${WHATSAPP_PHONE_ID}/messages`;
  const data = {
    messaging_product: 'whatsapp',
    to,
    type: 'text',
    text: { body: message }
  };

  await axios.post(url, data, {
    headers: {
      'Authorization': `Bearer ${WHATSAPP_TOKEN}`,
      'Content-Type': 'application/json'
    }
  });
}

async function validateWhatsAppWebhook(req) {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    console.log('Webhook verificado!');
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
}

module.exports = { receiveWebhookMessage, sendWhatsAppText, validateWhatsAppWebhook };
