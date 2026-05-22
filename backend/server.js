import express from 'express';
import 'dotenv/config';
import { applyCommonMiddlewares } from './middlewares/common.js';
import apiRoutes from './routes/index.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Apply common middlewares
applyCommonMiddlewares(app);

// API Routes
app.use('/api', apiRoutes);

app.listen(PORT, () => {
  console.log(`✅ Backend API running at http://localhost:${PORT}`);
});
