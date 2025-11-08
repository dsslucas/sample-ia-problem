const driverService = require ('./driver');

let deliveries = [
    { id: 'p1', name: 'Taisha W. Parsons', address: '4800 Fraggle Drive Schaumburg', phone: '14403205555', status: 'pending' },
    { id: 'p2', name: 'James L. David', address: '3937 Bicetown Road, New York, NY 10007', phone: '19173317689', status: 'pending' }
];

async function statusDeliveries (req, res){
    const availableDrivers = await driverService.availableDrivers();

    res.json({ drivers: availableDrivers, deliveries });
}

module.exports = {statusDeliveries}
