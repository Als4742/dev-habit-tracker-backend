const mongoose = require('mongoose');

//Schema
const USER = new mongoose.Schema({
    username: {type: String, required: true},
    categoryOfActivity: {type: String, required: true},
    date: {type: String, required: true, default: new Date().toDateString},
    durationInMinutes: {type: Number, required: true, default: 0},
    description: {type: String, default: ""}
});

module.exports = mongoose.model('USER', USER);