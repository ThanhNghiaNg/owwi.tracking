const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const EventSchema = new Schema(
    {
        name: { type: String, required: true },
        user_agent: { type: String, required: true },
        user_ip: { type: String, required: true },
        location: { type: String, required: true },
        data: { type: Schema.Types.Mixed, required: true },
        geo: { type: Schema.Types.Mixed, required: false },
        extra_data: { type: Schema.Types.Mixed, required: false }
    },
    {
        timestamps: true, // Enable timestamps
    });

const Event = mongoose.model('Event', EventSchema);
export default Event;