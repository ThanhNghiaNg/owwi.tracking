"use strict";
var mongoose = require('mongoose');
var Schema = mongoose.Schema;
var EventSchema = new Schema({
    name: { type: String, required: true },
    user_agent: { type: String, required: true },
    user_ip: { type: String, required: true },
    location: { type: String, required: true },
    data: { type: Schema.Types.Mixed, required: true },
    extra_data: { type: Schema.Types.Mixed, required: false }
});
module.exports = mongoose.model('Event', EventSchema);
