var express = require('express');
var router = express.Router();
var User = require('../models/user');
var bcrypt = require('bcryptjs');

// GET registration page.
router.get('/register', function(req, res, next) {
    res.render('register', {
        title: 'Register',
        message: ''
    });
});

// POST registration form.
router.post('/register', async function(req, res, next) {
    try {
        // Check whether the username already exists.
        var existingUser = await User.findOne({
            username: req.body.username
        });

        if (existingUser) {
            return res.render('register', {
                title: 'Register',
                message: 'That username is already taken.'
            });
        }

        // Hash the password.
        var hashedPassword = await bcrypt.hash(req.body.password, 10);

        // Create the new user.
        var newUser = new User({
            username: req.body.username,
            password: hashedPassword,
            email: req.body.email,
            displayName: req.body.displayName
        });

        // Save the user to MongoDB.
        await newUser.save();

        res.redirect('/users/login');

    } catch (error) {
        next(error);
    }
});

// GET login page.
router.get('/login', function(req, res, next) {
    res.render('login', {
        title: 'Login',
        message: ''
    });
});

// POST login form.
router.post('/login', async function(req, res, next) {
    try {
        // Find the user by username.
        var user = await User.findOne({
            username: req.body.username
        });

        if (!user) {
            return res.render('login', {
                title: 'Login',
                message: 'Invalid username or password.'
            });
        }

        // Check the submitted password.
        var passwordMatch = await bcrypt.compare(
            req.body.password,
            user.password
        );

        if (!passwordMatch) {
            return res.render('login', {
                title: 'Login',
                message: 'Invalid username or password.'
            });
        }

        // Store the logged-in user's information in the session.
        req.session.userId = user._id;
        req.session.username = user.username;
        req.session.displayName = user.displayName;

        // Save the session before redirecting.
        req.session.save(function(error) {
            if (error) {
                return next(error);
            }

            res.redirect('/home');
        });

    } catch (error) {
        next(error);
    }
});

// POST logout.
router.post('/logout', function(req, res, next) {
    req.session.destroy(function(error) {
        if (error) {
            return next(error);
        }

        res.redirect('/users/login');
    });
});

module.exports = router;
