const mongoose = require('mongoose');
const connectDB = async () => {
  try {
    let uri = `${process.env.MONGO_SCHEME}://`;

    if (process.env.MONGO_USERNAME && process.env.MONGO_PASSWORD) {
      uri += `${process.env.MONGO_USERNAME}:${process.env.MONGO_PASSWORD}@`;
    }

    uri += `${process.env.MONGO_HOST}:${process.env.MONGO_PORT}/${process.env.MONGO_DATABASE}`;

    await mongoose.connect(uri);
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
