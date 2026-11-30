const mongoose = require('mongoose');

// Connect to MongoDB Atlas
async function connectDB() {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected successfully');
}

// Export the database connection function
module.exports = connectDB;