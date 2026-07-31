var mongoose = require('mongoose');

mongoose.connect("mongodb://localhost:27017/db_merncrud").then(() => {
    console.log("Database connected successfully");
})