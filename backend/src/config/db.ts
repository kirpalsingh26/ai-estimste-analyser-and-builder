import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

let MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/estimate_ai';

export const connectDB = async (): Promise<void> => {
  if (MONGO_URI.includes('<') || MONGO_URI.includes('>')) {
    console.warn('⚠️ MONGO_URI in .env contains unreplaced placeholders. Falling back to local MongoDB.');
    MONGO_URI = 'mongodb://127.0.0.1:27017/estimate_ai';
  }

  const options: mongoose.ConnectOptions = {
    serverSelectionTimeoutMS: 2500,
  };

  try {
    const conn = await mongoose.connect(MONGO_URI, options);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error for ${MONGO_URI}: ${error}`);
    if (MONGO_URI !== 'mongodb://127.0.0.1:27017/estimate_ai') {
      console.log('Attempting fallback to local MongoDB (mongodb://127.0.0.1:27017/estimate_ai)...');
      try {
        const localConn = await mongoose.connect('mongodb://127.0.0.1:27017/estimate_ai', options);
        console.log(`MongoDB Connected (Fallback): ${localConn.connection.host}`);
        return;
      } catch (localErr) {
        console.warn('⚠️ Local MongoDB not running. Backend will continue serving API requests with in-memory fallbacks.');
      }
    } else {
      console.warn('⚠️ Local MongoDB not running. Backend will continue serving API requests with in-memory fallbacks.');
    }
  }
};

export default connectDB;
