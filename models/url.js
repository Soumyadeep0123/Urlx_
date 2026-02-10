const mongoose=require("mongoose")
const urlschema=new mongoose.Schema({
    shortId:{
        type:String,
        required:true,
        unique:true
    },
    redirectUrl:{
        type:String,
        required:true
    },
    visithistory:[{timestamp:{type:Number}}],
},{timestamps:true});
const URL=mongoose.model("URL",urlschema);
module.exports=URL;