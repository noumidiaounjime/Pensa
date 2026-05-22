import { Router } from 'express';
import * as todoController from '../controllers/todoController.js';

const router = Router();

router.get('/:code', todoController.getTodos);
router.post('/:code', todoController.saveTodos);

export default router;
