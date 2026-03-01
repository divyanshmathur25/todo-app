import express from "express";
import Todo from "../models/todo.js";

const router = express.Router();

// GET all todos
router.get("/", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

// CREATE todo
router.post("/", async (req, res) => {
  const { title } = req.body;

  const newTodo = new Todo({ title });
  await newTodo.save();

  res.status(201).json(newTodo);
});

// UPDATE todo
router.put("/:id", async (req, res) => {
  const { title, completed } = req.body;

  const updatedTodo = await Todo.findByIdAndUpdate(
    req.params.id,
    { title, completed },
    { new: true }
  );

  res.json(updatedTodo);
});

// DELETE todo
router.delete("/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Todo deleted" });
});

export default router;