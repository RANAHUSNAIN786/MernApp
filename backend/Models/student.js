var mongoose = require('mongoose');

var stdSchema = new mongoose.Schema({
    name:String,
    age:Number,
    class:Number,
    section:String
})   
var stdModel=mongoose.model('students',stdSchema);
module.exports=stdModel;  ;