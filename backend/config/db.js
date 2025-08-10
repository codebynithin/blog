const mongoose = require('mongoose');
const config = require('./config');

const connectDB = async () => {
  try {
    let uri = `${config.mongo.scheme}://`;

    if (config.mongo.username && config.mongo.password) {
      uri += `${config.mongo.username}:${config.mongo.password}@`;
    }

    uri += `${config.mongo.host}/${config.mongo.database}`;

    await mongoose.connect(uri);
    console.log(
      `MongoDB Connected: ${config.mongo.host}/${config.mongo.database}`,
    );
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
