const express = require('express');
const path = require('path');
const session = require('express-session');
const mongo = require('connect-mongo');
const MongoStore = mongo.default || mongo.MongoStore || mongo;
const passport = require('./passport');
const Workout = require('../models/workout');

const app = express();

// Import routes
let workoutRouter = require('../routes/workouts');
let authRouter = require('../routes/auth');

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

// Session configuration
app.set('trust proxy', 1);

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI
    }),
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000
    }
}));

// Initialize authentication
app.use(passport.initialize());
app.use(passport.session());

// Make user information available to EJS
app.use((req, res, next) => {
    res.locals.user = req.user || null;
    next();
});

// Home page and training statistics
app.get('/', async(req, res) => {
    try {
        const workouts = await Workout.find();

        let totalSets = 0;
        let totalVolume = 0;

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

// Login page
app.get('/login', (req, res) => {
    res.render('login', {
        title: 'Login'
    });
});

// Application routes
app.use('/auth', authRouter);
app.use('/workouts', workoutRouter);

module.exports = app;