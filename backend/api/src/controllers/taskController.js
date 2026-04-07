const Task = require('./models/Task');
const { addTaskJob } = require('./services/queueService');

const createTask = async (req, res) => {
  const { title, input, operation } = req.body;

  if (!title || !input || !operation) {
    return res.status(400).json({ success: false, message: 'Title, input, operation required' });
  }

  if (!['uppercase', 'lowercase', 'reverse', 'wordcount'].includes(operation)) {
    return res.status(400).json({ success: false, message: 'Invalid operation' });
  }

  const task = await Task.create({
    userId: req.user._id,
    title,
    input,
    operation
  });

  await addTaskJob(task._id.toString());

  res.status(201).json({
    success: true,
    task: { id: task._id, title: task.title, status: task.status }
  });
};

const getMyTasks = async (req, res) => {
  const tasks = await Task.find({ userId: req.user._id })
    .sort({ createdAt: -1 })
    .lean();
  res.json({ success: true, tasks });
};

module.exports = { createTask, getMyTasks };
