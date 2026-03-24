const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds instead of hanging
      socketTimeoutMS: 45000,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.error('💡 Tip: Check if your MongoDB Atlas cluster is accessible or use a local MongoDB');
    console.error('   Set MONGO_URI=mongodb://localhost:27017/ai-resume for local database');
    throw error; // Don't exit, let caller handle it
  }
};

module.exports = connectDB;
