const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const { Strategy: JWTStrategy, ExtractJwt } = require('passport-jwt');
const mongoose = require('mongoose');

const User = mongoose.model('users');

// Local strategy — authenticate by email + password at login
passport.use(
    new LocalStrategy({ usernameField: 'email' }, (email, password, done) => {
        User.findOne({ email })
            .then((user) => {
                if (!user) {
                    return done(null, false, { message: 'Incorrect email.' });
                }
                if (!user.validatePassword(password)) {
                    return done(null, false, { message: 'Incorrect password.' });
                }
                return done(null, user);
            })
            .catch((err) => done(err));
    })
);

// JWT strategy — validate Bearer token on protected routes
passport.use(
    new JWTStrategy(
        {
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: process.env.JWT_SECRET || 'travlrSecret'
        },
        (jwtPayload, done) => {
            User.findById(jwtPayload._id)
                .then((user) => (user ? done(null, user) : done(null, false)))
                .catch((err) => done(err, false));
        }
    )
);
