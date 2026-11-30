// Import Express
const express = require('express');

// Initialize the application
const app = express();

// Define the port
const PORT = 3000;

// Create the home route
app.get('/', (req, res) => {
    res.send('Welcome to FitTrack!');
});

// Start the web server
app.listen(PORT, () => {
    console.log(`FitTrack running on port ${PORT}`);
});