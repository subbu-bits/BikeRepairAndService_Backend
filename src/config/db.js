const mongoose = require("mongoose");

const connectDb = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Mongo Connected");

    }catch(err)
    {
        console.error("MongoDB connection Failed:",err.message);
        process.exit(1);
    }
}

module.exports = connectDb;