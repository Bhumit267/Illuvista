# 📋 How to Get Your MongoDB Connection String

## Step-by-Step Instructions:

### 1. Go to MongoDB Atlas
Open: https://cloud.mongodb.com/

### 2. Check Your Clusters
- Click "Database" in the left sidebar
- Do you see any clusters listed?
- What is the cluster name? (e.g., Cluster0, Cluster1)
- What is the status? (Active, Paused, or nothing?)

### 3. If You See a Cluster:
1. Click the "Connect" button on your cluster
2. Click "Drivers" or "Connect your application"
3. Select: Node.js driver
4. Copy the ENTIRE connection string shown
5. It should look like:
   ```
   mongodb+srv://<username>:<password>@clusterX.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### 4. If You DON'T See Any Clusters:
You need to create one:
1. Click "Build a Database" or "Create"
2. Choose "FREE" (M0 Sandbox)
3. Select a cloud provider and region
4. Click "Create Cluster"
5. Wait 3-5 minutes for it to be created

### 5. Create Database User (if needed):
1. Click "Database Access" (left sidebar under Security)
2. Click "Add New Database User"
3. Username: bhumit
4. Password: bhumit
5. Database User Privileges: "Atlas admin" or "Read and write to any database"
6. Click "Add User"

### 6. Whitelist IP:
1. Click "Network Access" (left sidebar under Security)
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"
5. Wait 2-3 minutes

---

## 🔍 What to Check Right Now:

Please go to MongoDB Atlas and answer these questions:

1. **Do you see a cluster in the "Database" section?** (Yes/No)
2. **If yes, what is the cluster name?**
3. **What is the exact hostname when you click "Connect"?**
4. **Is the cluster status "Active" or "Paused"?**
5. **Can you copy the EXACT connection string from the Atlas UI?**

---

## ⚠️ Current Issue:
The hostname `cluster0.hlpklsm.mongodb.net` does not resolve via DNS, which means:
- The cluster doesn't exist
- The hostname is incorrect
- The cluster was deleted
- You're looking at the wrong project

Please verify the exact connection string from your MongoDB Atlas dashboard.
