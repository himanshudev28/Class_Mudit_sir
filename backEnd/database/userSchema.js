let mongoose=require("mongoose")  ;
let userSchema=mongoose.Schema({
    firstname:{
        type:String,
        required:true
    },
    lastname:{
        type:String,
        required:true
    },
    status:{
        type:String,
        required:true
    }
})

module.exports=mongoose.model("userData",userSchema)  ;
// let userData=mongoose.model("userData",userSchema)  ;