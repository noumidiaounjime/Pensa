import { Router } from 'express';
import { getTodos, saveTodos } from '../lib/supabase.js';

const router = Router();

router.get("/:code", async (req, res) => {
  const todos = await getTodos(req.params.code);
  res.json({ todos });
});

router.post("/:code", async (req, res) => {
  const success = await saveTodos(req.params.code, req.body.todos);
  res.json({ success });
});

export default router;
