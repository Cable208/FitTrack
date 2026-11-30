const express = require('express');
const path = require('path');
const app = express();
const Workout = require('../models/workout');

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
app.use('/bootstrap-icons', express.static(path.join(__dirname, '../node_modules/bootstrap-icons')));

// Home page
// Home page and training statistics
app.get('/', async(req, res) => {
    try {
        const workouts = await Workout.find();

        let totalSets = 0;
        let totalVolume = 0;

        // Calculate training statistics
        for(let i = 0; i < workouts.length; i++) {
            totalSets += workouts[i].sets || 0;

            totalVolume += (workouts[i].sets || 0)
                * (workouts[i].reps || 0)
                * (workouts[i].weight || 0);
        }

        res.render('index', {
            title: 'Home',
            totalWorkouts: workouts.length,
            totalSets: totalSets,
            totalVolume: totalVolume
        });
    }
    catch(err) {
        console.log(err);
        res.status(500).send('Error loading home page');
    }
});

// Workout routes
app.use('/workouts', workoutRouter);

module.exports = app;