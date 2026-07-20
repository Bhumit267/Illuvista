const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// Read .env.local manually
const envPath = path.join(__dirname, '.env.local');
const envContent = fs.readFileSync(envPath, 'utf8');
const envLines = envContent.split('\n');
let MONGODB_URI = '';

for (const line of envLines) {
    if (line.startsWith('MONGODB_URI=')) {
        MONGODB_URI = line.substring('MONGODB_URI='.length).trim();
        break;
    }
}

console.log('Testing MongoDB Connection...');
console.log('MongoDB URI:', MONGODB_URI ? MONGODB_URI.replace(/:[^:@]+@/, ':****@') : 'NOT FOUND');

async function testConnection() {
    try {
        console.log('\n🔄 Attempting to connect...');
        
        const conn = await mongoose.connect(MONGODB_URI, {
            serverSelectionTimeoutMS: 10000,
            socketTimeoutMS: 45000,
            family:4
        });
        
        console.log('✅ Successfully connected to MongoDB!');
        console.log('📊 Database:', conn.connection.db.databaseName);
        console.log('🌐 Host:', conn.connection.host);
        console.log('🔌 Connection state:', conn.connection.readyState);
        
        // Test a simple query
        const collections = await conn.connection.db.listCollections().toArray();
        console.log('📁 Collections:', collections.map(c => c.name).join(', ') || 'None yet');
        
        await mongoose.disconnect();
        console.log('\n✅ Connection test successful!');
        process.exit(0);
    } catch (error) {
        console.error('\n❌ Connection failed!');
        console.error('Error:', error.message);
        
        if (error.message.includes('IP')) {
            console.error('\n🔒 IP WHITELIST ISSUE:');
            console.error('Your IP address is not whitelisted in MongoDB Atlas.');
            console.error('Please add your IP (66.103.24.191) to the whitelist.');
        }
        
        if (error.message.includes('authentication')) {
            console.error('\n🔑 AUTHENTICATION ISSUE:');
            console.error('Username or password might be incorrect.');
        }
        
        process.exit(1);
    }
}

testConnection();
