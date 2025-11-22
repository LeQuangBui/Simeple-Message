const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const messageSchema = new Schema({
    threadid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Thread'
    },
    author: {
        type: String
    },
    content: {
        type: String,
        required: true
    }
}, {timestamps: true});

const Message = mongoose.model("Message", messageSchema);

module.exports = Message;