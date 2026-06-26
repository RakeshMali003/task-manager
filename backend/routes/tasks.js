const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const prisma = require('../config/prisma');

// @route   GET /api/tasks
// @desc    Get all tasks for the logged in user
router.get('/', auth, async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
    });
    res.json(tasks);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/tasks
// @desc    Create a task
router.post('/', auth, async (req, res) => {
  const { title, description, status, assignedName, assignedEmail, progress } = req.body;

  try {
    const newTask = await prisma.task.create({
      data: {
        title,
        description,
        status: status || 'Pending',
        assignedName,
        assignedEmail,
        progress: progress || 0,
        userId: req.user.id,
      },
    });

    res.json(newTask);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT /api/tasks/:id
// @desc    Update a task
router.put('/:id', auth, async (req, res) => {
  const { title, description, status, assignedName, assignedEmail, progress } = req.body;

  try {
    // Verify task exists and belongs to user
    const task = await prisma.task.findUnique({
      where: { id: req.params.id },
    });

    if (!task || task.userId !== req.user.id) {
      return res.status(404).json({ message: 'Task not found or not authorized' });
    }

    const updatedTask = await prisma.task.update({
      where: { id: req.params.id },
      data: {
        ...(title && { title }),
        ...(description !== undefined && { description }),
        ...(status && { status }),
        ...(assignedName !== undefined && { assignedName }),
        ...(assignedEmail !== undefined && { assignedEmail }),
        ...(progress !== undefined && { progress }),
      },
    });

    res.json(updatedTask);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE /api/tasks/:id
// @desc    Delete a task
router.delete('/:id', auth, async (req, res) => {
  try {
    // Verify task exists and belongs to user
    const task = await prisma.task.findUnique({
      where: { id: req.params.id },
    });

    if (!task || task.userId !== req.user.id) {
      return res.status(404).json({ message: 'Task not found or not authorized' });
    }

    await prisma.task.delete({
      where: { id: req.params.id },
    });

    res.json({ message: 'Task removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
