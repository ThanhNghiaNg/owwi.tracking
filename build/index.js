"use strict";
var express = require('express');
var app = express();
var mongoose = require('mongoose');
var bodyParser = require('body-parser');
require('dotenv').config();
var eventRoutes = require('./routes/event');
var PORT = process.env.PORT;
var DATABASE_URI = process.env.DATABASE_URI;
app.use(express.json());
app.use(bodyParser.json());
app.get('/', function (req, res) {
    res.send('Hello World');
});
app.use('/event', eventRoutes);
mongoose.connect(DATABASE_URI).then(function (event) {
    console.log({ event: event });
    console.log('Connected to database');
    app.listen(PORT || 5000, function () {
        console.log("Server is running on port ".concat(PORT));
    });
});
