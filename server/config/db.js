const dns = require('dns');
const mongoose = require('mongoose');
const config = require('./env');

async function connectDB(uri = config.mongodbUri) {
  try {
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (err) {
    const isSrvLookupError =
      uri.startsWith('mongodb+srv://') &&
      /querySrv\s+(ECONNREFUSED|ETIMEOUT|ENOTFOUND)/i.test(err.message);

    if (isSrvLookupError) {
      try {
        dns.setServers(['8.8.8.8', '1.1.1.1']);
        const conn = await mongoose.connect(uri);
        console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
        return conn;
      } catch (retryErr) {
        console.error('MongoDB connection error:', retryErr.message);
        throw retryErr;
      }
    }

    console.error('MongoDB connection error:', err.message);
    throw err;
  }
}

module.exports = connectDB;
