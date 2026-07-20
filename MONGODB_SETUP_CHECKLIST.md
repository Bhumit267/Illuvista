# MongoDB Atlas Setup Checklist

## Step 1: Verify Network Access
1. Go to: https://cloud.mongodb.com/
2. Select your project
3. Click "Network Access" (left sidebar under Security)
4. Verify you see: `0.0.0.0/0` (Allow access from anywhere)
5. Check the status - it should be "Active" (green)
6. If it says "Pending", wait 2-3 minutes

## Step 2: Verify Database User
1. Click "Database Access" (left sidebar under Security)
2. Find your user: `bhumit`
3. Verify:
   - Password is: `bhumit`
   - Built-in Role: "Atlas admin" or "Read and write to any database"
   - Status: Active

## Step 3: Get Correct Connection String
1. Click "Database" (left sidebar)
2. Click "Connect" button on your cluster
3. Choose "Connect your application"
4. Select: Driver: Node.js, Version: 5.5 or later
5. Copy the connection string
6. It should look like:
   mongodb+srv://bhumit:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority

## Step 4: Update Connection String
Replace `<password>` with `bhumit` and add `/illuvista` before the `?`:
mongodb+srv://bhumit:bhumit@cluster0.xxxxx.mongodb.net/illuvista?retryWrites=true&w=majority

## Common Issues:
- ❌ IP not whitelisted (wait 2-3 minutes after adding)
- ❌ Wrong cluster hostname
- ❌ Incorrect username/password
- ❌ User doesn't have permissions
- ❌ Cluster is paused (free tier auto-pauses after inactivity)
