import mongoose from 'mongoose';
import config from './index';
import { logger, errorLogger } from './logger';

const connectDB = async () => {
  try {
    if (!config.database_url) {
      throw new Error('DATABASE_URL is not defined in env');
    }
    await mongoose.connect(config.database_url as string);
    logger.info('🛢️ Database connected successfully');
  } catch (error) {
    errorLogger.error('Failed to connect to database', error);
    process.exit(1);
  }
};

export default connectDB;
