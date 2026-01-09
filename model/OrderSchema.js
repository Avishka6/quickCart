const mongoose = require('mongoose');

const OrderSchema =
    new mongoose.Schema({
        products:{type:Array, required: true},
        total: { type: Number},
        status: { type: String, required: true},
        customer: { type: Object, required: true},
        trackingData: { type: Array, required: true},
        placedDate: { type: Date, required: true},
        shippedDate: { type: Date, required: true},



    });

module.exports = mongoose.model('order', OrderSchema);