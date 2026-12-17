const Task = require('../models/Task');

/**
 * GET /api/tasks
 * List tasks with optional filtering by status, priority, category, and search query.
 */
async function getTasks(req, res, next) {
  try {
    const { status, priority, category, search } = req.query;
    const filter = {};

    if (status && status !== 'All') filter.status = status;
    if (priority && priority !== 'All') filter.priority = priority;
    if (category && category !== 'All') filter.category = category;
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ title: regex }, { description: regex }, { assignee: regex }];
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: tasks.length, data: tasks });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/tasks/stats
 * Return summary counts grouped by status and critical priority.
 */
async function getTaskStats(req, res, next) {
  try {
    const [total, open, inProgress, resolved, critical] = await Promise.all([
      Task.countDocuments(),
      Task.countDocuments({ status: 'Open' }),
      Task.countDocuments({ status: 'In Progress' }),
      Task.countDocuments({ status: 'Resolved' }),
      Task.countDocuments({ priority: 'Critical', status: { $ne: 'Resolved' } }),
    ]);

    res.json({
      success: true,
      data: { total, open, inProgress, resolved, critical },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/tasks/:id
 * Fetch a single task by ID.
 */
async function getTaskById(req, res, next) {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      const err = new Error('Task not found');
      err.statusCode = 404;
      return next(err);
    }
    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/tasks
 * Create a new task.
 */
async function createTask(req, res, next) {
  try {
    const task = await Task.create(req.body);
    res.status(201).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/tasks/:id
 * Update an existing task by ID.
 */
async function updateTask(req, res, next) {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!task) {
      const err = new Error('Task not found');
      err.statusCode = 404;
      return next(err);
    }
    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/tasks/:id
 * Delete a task by ID.
 */
async function deleteTask(req, res, next) {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      const err = new Error('Task not found');
      err.statusCode = 404;
      return next(err);
    }
    res.json({ success: true, message: 'Task deleted successfully' });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getTasks,
  getTaskStats,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
