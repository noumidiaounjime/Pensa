import * as todoModel from '../models/todoModel.js';

export async function getTodos(req, res) {
  try {
    const todos = await todoModel.getTodos(req.params.code);
    res.json({ todos });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function saveTodos(req, res) {
  try {
    const success = await todoModel.saveTodos(req.params.code, req.body.todos);
    res.json({ success });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
