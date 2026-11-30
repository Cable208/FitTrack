const express = require('express');
const path = require('path');
const app = express();

// Import routes
let workoutRouter = require('../routes/workouts');

// Configure EJS
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Static files
app.use(express.static(path.join(__dirname, '../public')));

// Bootstrap and Bootswatch
app.use('/bootstrap', express.static(path.join(__dirname, '../node_modules/bootstrap')));
app.use('/bootswatch', express.static(path.join(__dirname, '../node_modules/bootswatch')));

// Home page
app.get('/', (req, res) => {
    res.send('Welcome to FitTrack!');
});

// Workout routes
app.use('/workouts', workoutRouter);

module.exports = app;