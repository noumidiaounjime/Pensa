import { Router } from 'express';
import todoRoutes from './todoRoutes.js';
import weatherRoutes from './weatherRoutes.js';

const router = Router();

router.use('/todo', todoRoutes);
router.use('/weather', weatherRoutes);

export default router;
