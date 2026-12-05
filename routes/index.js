var express = require('express');
var router = express.Router();
var Task = require('../models/task');

// GET home page.
router.get('/', async function(req, res, next) {
    try {
        var tasks = await Task.find();
        res.render('index', { title: 'Home', tasks: tasks });
    } catch (error) {
        next(error);
    }
});

// GET home page.
router.get('/home', async function(req, res, next) {
    try {
        var tasks = await Task.find();
        res.render('index', { title: 'Home', tasks: tasks });
    } catch (error) {
        next(error);
    }
});

// POST create task.
router.post('/tasks/create', async function(req, res, next) {
    try {
        var newTask = new Task({
            title: req.body.title,
            description: req.body.description,
            dueDate: req.body.dueDate,
            priority: req.body.priority,
            status: 'Pending'
        });

        await newTask.save();

        res.redirect('/home');
    } catch (error) {
        next(error);
    }
});

module.exports = router;