const passport = require('passport');
const mongoose = require('mongoose');

const User = mongoose.model('users');

const register = async (req, res) => {
    if (!req.body.name || !req.body.email || !req.body.password) {
        return res
            .status(400)
            .json({ message: 'All fields required: name, email, password' });
    }
    try {
        const user = new User();
        user.name = req.body.name;
        user.email = req.body.email;
        user.setPassword(req.body.password);
        await user.save();
        const token = user.generateJwt();
        return res.status(200).json({ token });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({ message: 'Email address is already registered.' });
        }
        return res.status(400).json({ message: err.message });
    }
};

const login = (req, res) => {
    if (!req.body.email || !req.body.password) {
        return res
            .status(400)
            .json({ message: 'All fields required: email, password' });
    }
    passport.authenticate('local', (err, user, info) => {
        if (err) return res.status(404).json(err);
        if (user) {
            const token = user.generateJwt();
            return res.status(200).json({ token });
        }
        return res.status(401).json(info);
    })(req, res);
};

module.exports = { register, login };
