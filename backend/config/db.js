import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    // Use the MongoDB URI from the environment variables
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('DB connected');
  } catch (error) {
    console.error('Connection error', error);
    process.exit(1); // Exit the process with a failure code
  }
};
