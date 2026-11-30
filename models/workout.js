// Adapted from the INFR3120U in-class Book model.
// Modified for FitTrack with AI assistance.

const { default: mongoose } = require("mongoose");

// Define the workout schema
let workoutModel = mongoose.Schema({
    exerciseName: String,
    muscleGroup: String,
    sets: Number,
    reps: Number,
    weight: Number,
    workoutDate: Date,
    notes: String
},
{
    collection: "workouts"
});

// Export the workout model
module.exports = mongoose.model('Workout', workoutModel);