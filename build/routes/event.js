"use strict";
var express = require('express');
var addEventController = require('../controllers/event').addEventController;
var router = express.Router();
router.get('/add', function (req, res) {
    return addEventController(req, res);
});
module.exports = router;
