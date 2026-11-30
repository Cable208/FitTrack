const mongoose = require('mongoose');

// Define the authenticated user model
let userModel = mongoose.Schema({
    provider: String,
    providerId: String,
    displayName: String
},
{
    collection: "users"
});

userModel.index(
    { provider: 1, providerId: 1 },
    { unique: true }
);

module.exports = mongoose.model('User', userModel);