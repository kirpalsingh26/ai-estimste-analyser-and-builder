import app from './app';
import connectDB from './config/db';

const PORT = process.env.PORT || 5001;

// Start Server immediately and connect to DB asynchronously
const startServer = () => {
  app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    console.log(`API URL: http://localhost:${PORT}/api`);
  });

  connectDB().catch((err: unknown) => {
    console.warn(`Database connection warning: ${err}`);
  });
};

startServer();
