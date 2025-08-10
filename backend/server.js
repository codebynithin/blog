const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');
const cors = require('cors');
const swaggerConfig = require('./config/swagger');
const app = express();
const compression = require('compression');

dotenv.config({ path: path.resolve(__dirname, '.env') });
connectDB();

const PORT = process.env.PORT;
const authRoutes = require('./routes/authRoutes');
const blogRoutes = require('./routes/blogRoutes');
const uploadRoutes = require('./routes/uploadRoutes');

app.use(cors());
app.use(express.json());
app.use(compression());

// Serve static files from the uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/blog', blogRoutes);
app.use('/api/v1/upload', uploadRoutes);
app.use('/api/v1', swaggerConfig.serve, swaggerConfig.setup);

app.listen(PORT, () => {
  console.log('Server running...');
});
