const express = require('express');
const path = require('path');

const app = express();

// Configure EJS view engine
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');

// Configure middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Serve static files
app.use(express.static(path.join(__dirname, '../public')));

// Home page route
app.get('/', (req, res) => {
    res.send('Welcome to FitTrack!');
});

// Export application
module.exports = app;