const whatsappService = require('./whatsapp');

// Drivers available (each one sinalize his availability on WhatsApp question)
let drivers = [
  { id: Math.random(), name: 'Joseph Martin', phone: '5511999990001', available: false },
  { id: Math.random(), name: 'Maria Claire', phone: '5511999990002', available: true },
  { id: Math.random(), name: 'Lucas Souza', phone: '16303290847', available: true },
  { id: Math.random(), name: 'Debora Ramirez', phone: '5562999999999', available: true },
];

async function notifyAvailability(req, res) {
  const availableDrivers = await availableDrivers();

  for (const d of availableDrivers) {
    await whatsappService.sendWhatsAppText(d.phone, `Good morning, ${d.name}! Are you available for deliveries today? Reply YES or NO.`);
  }
  res.json({ ok: true });
}

async function availableDrivers() {
  return drivers.filter(d => d.available);
}

async function assignAndSeed(req, res) {
  const availableDrivers = await availableDrivers();
  
  if (!availableDrivers.length) return res.json({ ok: false, msg: 'Not available drivers.' });

  // agrupar por região simples
  const groups = {};
  deliveries.filter(d => d.status === 'pending').forEach(d => {
    groups[d.region] = groups[d.region] || [];
    groups[d.region].push(d);
  });

  let i = 0;
  for (const region of Object.keys(groups)) {
    const regionDeliveries = groups[region];
    const driver = availableDrivers[i % availableDrivers.length];
    const waypoints = regionDeliveries.map(d => d.address);
    const link = deliveryService.createGoogleMapsRoute(WAREHOUSE_ADDRESS, waypoints);

    let msg = `Hello, ${driver.name}! That's your today deliveries:\n\n`;
    for (const d of regionDeliveries) {
      msg += `📦 ID ${d.id}\n${d.name}\n${d.address}\nPhone: ${d.phone}\n\n`;
    }
    msg += `Suggested route: ${link}\n`;
    msg += `When finished, reply SUBMITTED <ID> or DID_NOT_SUBMIT <ID>.`;

    await whatsappService.sendWhatsAppText(driver.phone, msg);
    i++;
  }

  res.json({ ok: true });
}

module.exports = { availableDrivers, notifyAvailability, assignAndSeed }