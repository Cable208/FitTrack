const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const User = require('../models/user');

// Find or register an authenticated user
async function verifyUser(accessToken, refreshToken, profile, done) {
    try {
        let user = await User.findOneAndUpdate(
            {
                provider: profile.provider,
                providerId: profile.id
            },
            {
                displayName: profile.displayName || profile.username
            },
            {
                upsert: true,
                new: true
            }
        );

        return done(null, user);
    }
    catch(err) {
        return done(err);
    }
}

// Google authentication
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.BASE_URL + '/auth/google/callback',
    state: true
}, verifyUser));

// GitHub authentication
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: process.env.BASE_URL + '/auth/github/callback',
    state: true
}, verifyUser));

// Store the user ID in the session
passport.serializeUser((user, done) => {
    done(null, user.id);
});

// Retrieve the authenticated user
passport.deserializeUser(async(id, done) => {
    try {
        let user = await User.findById(id);
        done(null, user);
    }
    catch(err) {
        done(err);
    }
});

module.exports = passport;