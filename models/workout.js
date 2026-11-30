// Adapted from the INFR3120U class Book model

const { default: mongoose } = require("mongoose");

// Define workout fields and validation rules
let workoutModel = mongoose.Schema({
    exerciseName: {
        type: String,
        required: true,
        trim: true
    },
    muscleGroup: {
        type: String,
        required: true
    },
    sets: {
        type: Number,
        required: true,
        min: 1
    },
    reps: {
        type: Number,
        required: true,
        min: 1
    },
    weight: {
        type: Number,
        required: true,
        min: 0
    },
    workoutDate: {
        type: Date,
        required: true
    },
    notes: String
},
{
    collection: "workouts"
});

module.exports = mongoose.model('Workout', workoutModel);