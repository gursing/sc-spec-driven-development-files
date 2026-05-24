import express, { Request, Response } from 'express';
import { runMigrations } from './db/migrate';

// Execute database migrations on server boot
try {
  runMigrations();
} catch (err) {
  console.error('❌ Failed to run database migrations, exiting...', err);
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware for parsing JSON requests
app.use(express.json());

// Base health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    message: 'AgentClinic Server is running',
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`🚀 AgentClinic Server is now running!`);
  console.log(`📡 Port: http://localhost:${PORT}`);
  console.log(`🩺 Health: http://localhost:${PORT}/health`);
  console.log(`=========================================`);
});
