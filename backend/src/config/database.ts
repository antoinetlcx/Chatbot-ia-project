import mongoose from 'mongoose';

export const connectDatabase = async (): Promise<void> => {
  try {
    const DATABASE_URL = process.env.DATABASE_URL;

    if (!DATABASE_URL) {
      throw new Error('DATABASE_URL is not defined in environment variables');
    }

    await mongoose.connect(DATABASE_URL);

    console.log('✅ MongoDB connected successfully');

    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️  MongoDB disconnected');
    });

  } catch (error) {
    console.error('❌ Database connection failed:', error);
    throw error;
  }
};
