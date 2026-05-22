import { Router } from 'express';
import todoRouter from './todo.js';
import weatherRouter from './weather.js';

const router = Router();

router.use('/todo', todoRouter);
router.use('/weather', weatherRouter);

export default router;
