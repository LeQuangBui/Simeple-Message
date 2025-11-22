const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const threadSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
    }
}, {timestamps: true});

const Thread = mongoose.model("Thread", threadSchema);

module.exports = Thread;