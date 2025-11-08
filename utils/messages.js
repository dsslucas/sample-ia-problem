function buildDeliveryMessage(driver, deliveries, mapsLink) {
    let msg = `Hello, ${driver.name}! That's your today deliveries:\n\n`;
    for (const d of deliveries) {
        text += `📦 ${d.name}\n${d.address}\nTel: ${d.phone}\n\n`;
    }
    msg += `Suggested route: ${mapsLink}\n`;
    msg += `When finished, reply SUBMITTED <ID> or DID_NOT_SUBMIT <ID>.`;
    return msg;
}
module.exports = { buildDeliveryMessage };
