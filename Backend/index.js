const express = require("express");
const mongoose = require("mongoose");
const userModel = require("./Models/formmodels");
const cors = require("cors");
require('dotenv').config();

const { UserRouter } = require("./Routes/web/webRoutes");

const app = express();
app.use(cors());
app.use(express.json());

async function fixDatabaseIndexes() {
    try {
        const collection = mongoose.connection.collection('usercollections');
        const indexes = await collection.indexes();
        const categoryIndex = indexes.find(idx => idx.name === 'category_1');
        
        if (categoryIndex) {
            await collection.dropIndex('category_1');
         } 
        
        await userModel.syncIndexes();
    
    } catch (error) {
        console.log("Error fixing indexes:", error.message);
    }
}
// user url
app.use("/User",UserRouter)

mongoose.connect(process.env.DBURL)
    .then(async () => {
        // Run the index fix after connection is established
        await fixDatabaseIndexes();
        
        // Start the server
        app.listen(process.env.PORT);
    })
    .catch(err => {
        console.log(" MongoDB connection error:", err);
        process.exit(1);
    });

// Handle process termination
process.on('SIGINT', async () => {
    await mongoose.connection.close();
    console.log('MongoDB connection closed');
    process.exit(0);
});