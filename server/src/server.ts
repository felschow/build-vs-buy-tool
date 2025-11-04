import express, { Application } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initializeDatabase, closeDatabase } from './db/database.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

// Import routes
import assessmentsRouter from './routes/assessments.js';
import analyticsRouter from './routes/analytics.js';
import samplesRouter from './routes/samples.js';

// Configure dotenv
dotenv.config();

// Environment variables
const PORT = process.env.PORT || 3001;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';
const NODE_ENV = process.env.NODE_ENV || 'development';

/**
 * Create and configure Express application
 */
function createApp(): Application {
  const app = express();

  // Configure CORS
  app.use(cors({
    origin: CORS_ORIGIN,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));

  // Parse JSON request bodies
  app.use(express.json());

  // Parse URL-encoded request bodies
  app.use(express.urlencoded({ extended: true }));

  // Health check endpoint
  app.get('/health', (req, res) => {
    res.json({
      success: true,
      message: 'Server is running',
      environment: NODE_ENV,
      timestamp: new Date().toISOString()
    });
  });

  // Mount API routes
  app.use('/api/assessments', assessmentsRouter);
  app.use('/api/analytics', analyticsRouter);
  app.use('/api/samples', samplesRouter);

  // 404 handler - must be after all routes
  app.use(notFoundHandler);

  // Error handler - must be last
  app.use(errorHandler);

  return app;
}

/**
 * Initialize database and start server
 */
async function startServer(): Promise<void> {
  try {
    console.log('Starting Build vs Buy Assessment Tool Server...');
    console.log(`Environment: ${NODE_ENV}`);

    // Initialize database
    console.log('Initializing database...');
    initializeDatabase();

    // Create Express app
    const app = createApp();

    // Start server
    const server = app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
      console.log(`CORS enabled for origin: ${CORS_ORIGIN}`);
      console.log(`Health check available at: http://localhost:${PORT}/health`);
      console.log(`API endpoints available at: http://localhost:${PORT}/api`);
    });

    // Graceful shutdown handling
    const shutdown = async (signal: string) => {
      console.log(`\n${signal} received. Starting graceful shutdown...`);

      server.close(() => {
        console.log('HTTP server closed');

        try {
          closeDatabase();
          console.log('Database connection closed');
          console.log('Graceful shutdown completed');
          process.exit(0);
        } catch (error) {
          console.error('Error during shutdown:', error);
          process.exit(1);
        }
      });

      // Force shutdown after 10 seconds
      setTimeout(() => {
        console.error('Forced shutdown after timeout');
        process.exit(1);
      }, 10000);
    };

    // Handle shutdown signals
    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));

    // Handle uncaught errors
    process.on('uncaughtException', (error) => {
      console.error('Uncaught Exception:', error);
      shutdown('UNCAUGHT_EXCEPTION');
    });

    process.on('unhandledRejection', (reason, promise) => {
      console.error('Unhandled Rejection at:', promise, 'reason:', reason);
      shutdown('UNHANDLED_REJECTION');
    });

  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

// Create app instance for export (useful for testing)
export const app = createApp();

// Start server if this file is run directly
if (import.meta.url === `file://${process.argv[1]}`) {
  startServer();
}

export default app;
