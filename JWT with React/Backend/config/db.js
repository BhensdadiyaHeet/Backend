const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://heet_db_user:191205@cluster0.hzutngg.mongodb.net/?appName=Cluster0")
.then(()=>{
    console.log("db connected");
    
}).catch((err)=>{
    console.log(err);
})

// const db = mongoose.connection

// db.once("open",(err)=>{
//     err ? console.log(err) : console.log("Connected to the database successfully");
// })

// module.exports = db;

