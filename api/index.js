const app = require('../server');
const connectDB = require('../config/db');

let databaseConnected = false;

module.exports = async (request, response) => {
  if (!databaseConnected) {
    await connectDB();
    databaseConnected = true;
  }

  return app(request, response);
};
