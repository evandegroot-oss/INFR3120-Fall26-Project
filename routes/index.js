var express = require('express');
var router = express.Router();
var Task = require('../models/task');

// Check whether the user is logged in.
function requireLogin(req, res, next) {
    if (!req.session.userId) {
        return res.redirect('/users/login');
    }

    next();
}

// GET home page.
router.get('/', async function(req, res, next) {
    try {
        var tasks = [];

        if (req.session.userId) {
            tasks = await Task.find({ user: req.session.userId });
        }

        res.render('index', { title: 'Home', tasks: tasks });
    } catch (error) {
        next(error);
    }
});

// GET home page.
router.get('/home', async function(req, res, next) {
    try {
        var tasks = [];

        if (req.session.userId) {
            tasks = await Task.find({ user: req.session.userId });
        }

        res.render('index', { title: 'Home', tasks: tasks });
    } catch (error) {
        next(error);
    }
});

// POST create task.
router.post('/tasks/create', requireLogin, async function(req, res, next) {
    try {
        var newTask = new Task({
            title: req.body.title,
            description: req.body.description,
            dueDate: req.body.dueDate,
            priority: req.body.priority,
            status: 'Pending',
            user: req.session.userId
        });

        await newTask.save();

        res.redirect('/home');
    } catch (error) {
        next(error);
    }
});

// GET edit task page.
router.get('/tasks/edit/:id', requireLogin, async function(req, res, next) {
    try {
        var task = await Task.findOne({
            _id: req.params.id,
            user: req.session.userId
        });

        if (!task) {
            return res.status(404).send('Task not found');
        }

        res.render('edit', {
            title: 'Edit Task',
            task: task
        });
    } catch (error) {
        next(error);
    }
});

// POST update task.
router.post('/tasks/edit/:id', requireLogin, async function(req, res, next) {
    try {
        var task = await Task.findOneAndUpdate({
            _id: req.params.id,
            user: req.session.userId
        }, {
            title: req.body.title,
            description: req.body.description,
            dueDate: req.body.dueDate,
            priority: req.body.priority,
            status: req.body.status
        });

        if (!task) {
            return res.status(404).send('Task not found');
        }

        res.redirect('/home');
    } catch (error) {
        next(error);
    }
});

// POST delete task.
router.post('/tasks/delete/:id', requireLogin, async function(req, res, next) {
    try {
        var task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.session.userId
        });

        if (!task) {
            return res.status(404).send('Task not found');
        }

        res.redirect('/home');
    } catch (error) {
        next(error);
    }
});

module.exports = router;
