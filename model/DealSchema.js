const mongoose = require('mongoose');

const DealSchema =
    new mongoose.Schema({
        dealDisplayName:{type:String, required: true, unique: true},
        description: { type: String},
        type: { type: String, required: true},
        diacount: { type: Number, required: true},

    });

module.exports = mongoose.model('deal', DealSchema);