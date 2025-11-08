require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');

const webhookRoutes = require('./routes/webhook');
const driverRoutes = require('./routes/driver');
const deliveryRoutes = require('./routes/delivery');

const app = express();
app.use(bodyParser.json());

app.use('/webhook', webhookRoutes);
app.use('/drivers', driverRoutes);
app.use('/deliveries', deliveryRoutes);
app.use('/schedule', scheduleRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at port ${PORT}.`));
