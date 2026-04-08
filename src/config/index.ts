import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(process.cwd(), '.env') });

export default {
  env: process.env.NODE_ENV,
  port: process.env.PORT || 5000,
  database_url: process.env.DATABASE_URL,
  jwt: {
    secret: process.env.JWT_SECRET || 'secret',
    expires_in: process.env.JWT_EXPIRES_IN || '15m',
    refresh_secret: process.env.JWT_REFRESH_SECRET || 'refresh_secret',
    refresh_expires_in: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  },
  sslcommerz: {
    store_id: process.env.STORE_ID,
    store_password: process.env.STORE_PASSWORD,
    is_live: process.env.STORE_IS_LIVE === 'true',
  }
};
