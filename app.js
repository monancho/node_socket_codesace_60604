const express = require('express');
const app = express();

app.use(express.json());
const countRouter = require('./routes/CountRouter');

app.use('/', countRouter);

module.exports = app;