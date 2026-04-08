import { Server } from 'http';
import app from './app';
import config from './config';
import connectDB from './config/db';
import { logger, errorLogger } from './config/logger';

let server: Server;

async function bootstrap() {
  try {
    await connectDB();
    server = app.listen(config.port, () => {
      logger.info(`🚀 Server running on port ${config.port}`);
    });
  } catch (err) {
    errorLogger.error('Failed to start the server', err);
  }

  process.on('unhandledRejection', (error) => {
    if (server) {
      server.close(() => {
        errorLogger.error(error);
        process.exit(1);
      });
    } else {
      process.exit(1);
    }
  });
}

bootstrap();

process.on('SIGTERM', () => {
  logger.info('SIGTERM is received');
  if (server) {
    server.close();
  }
});
