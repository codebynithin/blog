const express = require('express');
const path = require('path');
const connectDB = require('./config/db');
const cors = require('cors');
const swaggerConfig = require('./config/swagger');
const config = require('./config/config');
const app = express();
const compression = require('compression');

if (
  process.argv.includes('--env') &&
  process.argv[process.argv.indexOf('--env') + 1] === 'production'
) {
  process.env.NODE_ENV = 'production';
}

connectDB();

const PORT = config.port;
const authRoutes = require('./routes/authRoutes');
const blogRoutes = require('./routes/blogRoutes');
const uploadRoutes = require('./routes/uploadRoutes');

app.use(cors(config.cors));
app.use(express.json());
app.use(compression());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/blog', blogRoutes);
app.use('/api/v1/upload', uploadRoutes);
app.use('/api/v1', swaggerConfig.serve, swaggerConfig.setup);

app.listen(PORT, () => {
  console.log(
    `Server running in ${process.env.NODE_ENV || 'development'} mode...`,
  );
});
