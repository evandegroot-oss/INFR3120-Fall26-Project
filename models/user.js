var mongoose = require('mongoose');

// Define the structure of a user.
var userSchema = new mongoose.Schema({
    username: String,
    password: String,
    email: String,
    displayName: String
});

module.exports = mongoose.model('User', userSchema);
