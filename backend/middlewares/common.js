import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import express from 'express';

/**
 * Configures and applies common middlewares to the Express app.
 * @param {import('express').Express} app The Express application instance.
 */
export function applyCommonMiddlewares(app) {
  app.use(cors());
  app.use(helmet());
  app.use(morgan('dev'));
  app.use(express.json());
}
