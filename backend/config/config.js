/**
 * Configuration file to handle environment-specific settings
 * Overrides .env variables based on NODE_ENV
 */
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const isProduction = process.env.NODE_ENV === 'production';
const config = {
  port: process.env.PORT || 5000,
  mongo: {
    scheme: process.env.MONGO_SCHEME,
    host: process.env.MONGO_HOST,
    database: process.env.MONGO_DATABASE,
    username: process.env.MONGO_USERNAME,
    password: process.env.MONGO_PASSWORD,
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: '30m',
  },
  cors: {
    origin: isProduction
      ? 'https://blog.codebynithin.com'
      : 'http://localhost:3000',
    credentials: true,
  },
  api: {
    baseUrl: isProduction
      ? 'https://blog.codebynithin.com/api/v1'
      : `http://localhost:${process.env.PORT || 5000}/api/v1`,
  },
};

if (isProduction) {
  if (process.env.PROD_MONGO_SCHEME) {
    config.mongo.scheme = process.env.PROD_MONGO_SCHEME;
  }

  if (process.env.PROD_MONGO_HOST) {
    config.mongo.host = process.env.PROD_MONGO_HOST;
  }

  if (process.env.PROD_MONGO_DATABASE) {
    config.mongo.database = process.env.PROD_MONGO_DATABASE;
  }

  if (process.env.PROD_MONGO_USERNAME) {
    config.mongo.username = process.env.PROD_MONGO_USERNAME;
  }

  if (process.env.PROD_MONGO_PASSWORD) {
    config.mongo.password = process.env.PROD_MONGO_PASSWORD;
  }

  if (process.env.PROD_JWT_SECRET) {
    config.jwt.secret = process.env.PROD_JWT_SECRET;
  }

  console.log('Running in production mode...');
} else {
  console.log('Running in development mode...');
}

module.exports = config;
