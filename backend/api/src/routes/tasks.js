const express = require('express');
const { createTask, getMyTasks } = require('./controllers/taskController');
const protect = require('./middleware/auth');

const router = express.Router();

router.use(protect);
router.post('/', createTask);
router.get('/', getMyTasks);

module.exports = router;
