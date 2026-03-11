const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    title: {
        type: String,
        // unique: false is not needed as it's false by default
    },
    category: {
        type: String,
        // unique: false is not needed
    },
    amount: {
        type: String,
        // unique: false is not needed
    }
});

const userModel = mongoose.model('usercollection', userSchema);

module.exports = userModel;