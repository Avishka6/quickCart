const mongoose = require('mongoose');

const userSchema =
    new mongoose.Schema({
        role:{type:String, required: true, unique: true},
        description: { type: String, required: true},
    });

module.exports = mongoose.model('role', userSchema);