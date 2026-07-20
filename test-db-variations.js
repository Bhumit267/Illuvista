const mongoose = require('mongoose');

const baseUri = 'mongodb+srv://bhumit:bhumit@cluster0.hlpklsm.mongodb.net/illuvista';

const variations = [
    {
        name: 'Standard with retryWrites',
        uri: `${baseUri}?retryWrites=true&w=majority`
    },
    {
        name: 'Without retryWrites',
        uri: `${baseUri}?w=majority`
    },
    {
        name: 'Minimal parameters',
        uri: baseUri
    },
    {
        name: 'With SSL and timeout',
        uri: `${baseUri}?retryWrites=true&w=majority&ssl=true&serverSelectionTimeoutMS=5000`
    },
    {
        name: 'With authSource',
        uri: `${baseUri}?retryWrites=true&w=majority&authSource=admin`
    },
    {
        name: 'Standard SRV without database',
        uri: 'mongodb+srv://bhumit:bhumit@cluster0.hlpklsm.mongodb.net/?retryWrites=true&w=majority'
    }
];

async function testConnection(config) {
    console.log(`\n🧪 Testing: ${config.name}`);
    console.log(`   URI: ${config.uri.replace(/bhumit:bhumit/, 'bhumit:****')}`);
    
    try {
        const conn = await mongoose.connect(config.uri, {
            serverSelectionTimeoutMS: 8000,
            socketTimeoutMS: 45000,
        });
        
        console.log(`   ✅ SUCCESS!`);
        console.log(`   📊 Database: ${conn.connection.db.databaseName}`);
        console.log(`   🌐 Host: ${conn.connection.host}`);
        
        await mongoose.disconnect();
        return true;
    } catch (error) {
        console.log(`   ❌ FAILED: ${error.message.substring(0, 100)}`);
        return false;
    }
}

async function runTests() {
    console.log('🔍 Testing MongoDB Connection Variations...\n');
    
    for (const config of variations) {
        const success = await testConnection(config);
        if (success) {
            console.log('\n✅ Found working configuration!');
            console.log(`Use this in .env.local:\nMONGODB_URI=${config.uri}`);
            process.exit(0);
        }
    }
    
    console.log('\n❌ All connection attempts failed.');
    console.log('\nPossible issues:');
    console.log('1. Cluster hostname is incorrect');
    console.log('2. IP address not whitelisted (wait 2-3 minutes after adding)');
    console.log('3. Username or password is incorrect');
    console.log('4. Cluster is paused or deleted');
    console.log('5. Network/firewall blocking MongoDB Atlas');
    process.exit(1);
}

runTests();
