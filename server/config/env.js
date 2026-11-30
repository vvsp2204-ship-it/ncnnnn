const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const nodeEnv = process.env.NODE_ENV || 'development';
const defaultClientUrl =
  nodeEnv === 'production' ? 'https://studyconnect-dgd.pages.dev' : 'http://localhost:3000';

const config = {
  port: parseInt(process.env.PORT, 10) || 5000,
  nodeEnv,
  clientUrl: (process.env.CLIENT_URL || defaultClientUrl).replace(/\/+$/, ''),
  mongodbUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/skillconnect',
  jwtSecret: process.env.JWT_SECRET || 'dev_only_fallback_secret_change_me',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  paymentSecretKey: (process.env.PAYMENT_PROVIDER_SECRET_KEY || '').trim(),
  paymentWebhookSecret: (process.env.PAYMENT_PROVIDER_WEBHOOK_SECRET || '').trim(),
};

if (!process.env.JWT_SECRET && config.nodeEnv === 'production') {
  throw new Error('JWT_SECRET environment variable must be set in production.');
}

module.exports = config;
