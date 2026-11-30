const express = require('express');
const router = express.Router();
const passport = require('../config/passport');

/* Google Authentication */

// Redirect the user to Google
router.get('/google',
    passport.authenticate('google', {
        scope: ['profile', 'email']
    })
);

// Handle Google authentication
router.get('/google/callback',
    passport.authenticate('google', {
        failureRedirect: '/login'
    }),
    (req, res) => {
        res.redirect('/workouts');
    }
);

/* GitHub Authentication */

// Redirect the user to GitHub
router.get('/github',
    passport.authenticate('github')
);

// Handle GitHub authentication
router.get('/github/callback',
    passport.authenticate('github', {
        failureRedirect: '/login'
    }),
    (req, res) => {
        res.redirect('/workouts');
    }
);

/* Logout Operation */

router.post('/logout', (req, res, next) => {
    req.logout(function(err) {
        if (err) {
            return next(err);
        }

        res.redirect('/');
    });
});

module.exports = router;