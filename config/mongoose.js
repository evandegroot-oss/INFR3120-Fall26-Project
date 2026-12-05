var mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB Atlas.
function configureMongoose() {

    return mongoose.connect(process.env.MONGODB_URI)
        .then(function() {
            console.log('Connected to MongoDB Atlas');
        })
        .catch(function(error) {
            console.error('MongoDB connection error:', error);
            throw error;
        });
}

module.exports = configureMongoose;