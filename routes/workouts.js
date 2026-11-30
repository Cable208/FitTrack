// Adapted from the INFR3120U class Book router

let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');

// Connect the router with the workout model
let Workout = require('../models/workout');

// Authentication middleware
let requireAuth = require('../middleware/auth');

/* Read Operation */
router.get('/', async(req, res, next) => {
    try {
        const Workoutlist = await Workout.find();

        res.render('workouts/list', {
            title: 'Workouts',
            Workoutlist: Workoutlist
        });
    }
    catch(err) {
        console.log(err);
        res.status(500).send('Error on Server');
    }
});

/* Create Operation */

// Display the add workout form
router.get('/add', requireAuth, (req, res, next) => {
    res.render('workouts/add', {
        title: 'Add Workout'
    });
});

// Save the workout to MongoDB
router.post('/add', requireAuth, async(req, res, next) => {
    try {
        let newWorkout = new Workout({
            exerciseName: req.body.exerciseName,
            muscleGroup: req.body.muscleGroup,
            sets: req.body.sets,
            reps: req.body.reps,
            weight: req.body.weight,
            workoutDate: req.body.workoutDate,
            notes: req.body.notes
        });

        await newWorkout.save();
        res.redirect('/workouts');
    }
    catch(err) {
        console.log(err);
        res.status(500).send('Error adding workout');
    }
});

/* Update Operation */

// Display the edit workout form
router.get('/edit/:id', requireAuth, async(req, res, next) => {
    try {
        let workout = await Workout.findById(req.params.id);

        if (!workout) {
            return res.status(404).send('Workout not found');
        }

        res.render('workouts/edit', {
            title: 'Edit Workout',
            workout: workout
        });
    }
    catch(err) {
        console.log(err);
        res.status(500).send('Error retrieving workout');
    }
});

// Update the existing workout
router.post('/edit/:id', requireAuth, async(req, res, next) => {
    try {
        let updatedWorkout = {
            exerciseName: req.body.exerciseName,
            muscleGroup: req.body.muscleGroup,
            sets: req.body.sets,
            reps: req.body.reps,
            weight: req.body.weight,
            workoutDate: req.body.workoutDate,
            notes: req.body.notes
        };

        await Workout.findByIdAndUpdate(
            req.params.id,
            updatedWorkout,
            { runValidators: true }
        );

        res.redirect('/workouts');
    }
    catch(err) {
        console.log(err);
        res.status(500).send('Error updating workout');
    }
});

/* Delete Operation */

// Delete a workout from MongoDB
router.post('/delete/:id', requireAuth, async(req, res, next) => {
    try {
        await Workout.findByIdAndDelete(req.params.id);

        res.redirect('/workouts');
    }
    catch(err) {
        console.log(err);
        res.status(500).send('Error deleting workout');
    }
});

module.exports = router;