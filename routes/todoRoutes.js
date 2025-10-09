const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

//  Create a todo
router.post('/', async (req, res) => {
  try {
    const { title } = req.body;
    const todo = await Todo.create({title, completed:false});
    res.status(201).json({data:todo,message:"Item added successfully"});
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

//  Get all todos
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find();
    res.status(201).json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get a single todo
router.get('/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ error: 'Not found' });
    res.json(todo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  Update a todo
router.put('/:id', async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!todo) return res.status(404).json({ error: 'Not found' });
    res.json(todo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

//  Delete a todo
router.delete('/:id', async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) return res.status(404).json({ error: 'Not found' });
    res.json({ id: req.params.id, message: 'Item deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete All
router.delete('/', async (req, res) => {
  try {
    const todo = await Todo.deleteMany();
    if (!todo) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'All item deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// router.patch('/:id', async (req, res) => {
// PATCH /api/todos/:id to toggle completed
router.patch('/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ error: "Not found" });

    todo.completed = !todo.completed;
    await todo.save();

    res.json({ id: todo._id, completed: todo.completed, message: "Todo updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;


