const mongoose = require('mongoose');
const Redis = require('ioredis');
require('dotenv').config();

// --- Connect to MongoDB ---
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.error('❌ MongoDB connection error:', err));

// --- Connect to Redis ---
const redis = new Redis(process.env.REDIS_URL);

redis.on('connect', () => {
    console.log('✅ Connected to Redis');
});

redis.on('error', (err) => {
    console.error('❌ Redis connection error:', err);
});

// --- Example Usage ---
async function testDatabases() {
    // Save to MongoDB
    // const User = mongoose.model('User', new mongoose.Schema({ name: String }));
    // await User.create({ name: 'Alice' });

    // Cache in Redis (Expires in 60 seconds)
    await redis.set('session:123', 'user_data_here', 'EX', 60);
    const cachedData = await redis.get('session:123');
    console.log('Redis cached data:', cachedData);
}

testDatabases();