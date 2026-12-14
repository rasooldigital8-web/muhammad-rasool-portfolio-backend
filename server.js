require('dotenv').config();

const path = require('path');
const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const connectDB = require('./config/db');

const app = express();

const allowedOrigins = [
  process.env.CLIENT_URL,
  'http://127.0.0.1:5173',
  'http://localhost:5173',
].filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error('Origin is not allowed by CORS'));
  },
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/api/health', (request, response) => {
  response.status(200).json({
    success: true,
    status: 'running',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

const routes = [
  ['/api/auth', './routes/authRoutes'],
  ['/api/inquiries', './routes/inquiryRoutes'],
  ['/api/projects', './routes/projectRoutes'],
  ['/api/services', './routes/serviceRoutes'],
  ['/api/settings', './routes/settingsRoutes'],
  ['/api/testimonials', './routes/testimonialRoutes'],
];

for (const [routePath, modulePath] of routes) {
  try {
    const routeModule = require(modulePath);
    if (typeof routeModule === 'function') {
      app.use(routePath, routeModule);
    }
  } catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND') {
      throw error;
    }
  }
}

app.use((request, response) => {
  response.status(404).json({
    success: false,
    message: `Route not found: ${request.method} ${request.originalUrl}`,
  });
});

app.use((error, request, response, next) => {
  if (response.headersSent) {
    return next(error);
  }

  console.error(error.stack || error.message);
  response.status(error.statusCode || error.status || 500).json({
    success: false,
    message: error.message || 'Internal server error',
  });
});

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';
let server;

const startServer = async () => {
  await connectDB();
  server = app.listen(PORT, HOST, () => {
    console.log(`Server running at http://127.0.0.1:${PORT}`);
    console.log(`Listening on ${HOST}:${PORT}`);
  });
};

const shutDown = async (signal) => {
  console.log(`\n${signal} received. Closing server...`);

  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }

  await mongoose.connection.close();
  process.exit(0);
};

process.on('SIGINT', () => shutDown('SIGINT'));
process.on('SIGTERM', () => shutDown('SIGTERM'));

if (require.main === module) {
  startServer().catch((error) => {
    console.error(`Unable to start server: ${error.message}`);
    process.exit(1);
  });
}

module.exports = app;