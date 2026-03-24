require('dotenv').config();
const mongoose = require('mongoose');

console.log('Testing MongoDB connection...');
console.log('MONGO_URI:', process.env.MONGO_URI ? 'Set (hidden)' : 'NOT SET');

mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 5000,
})
.then((conn) => {
  console.log('✅ Connected successfully to:', conn.connection.host);
  process.exit(0);
})
.catch((err) => {
  console.error('❌ Connection failed:', err.message);
  process.exit(1);
});

setTimeout(() => {
  console.error('⏱️ Connection timeout after 10 seconds');
  process.exit(1);
}, 10000);
