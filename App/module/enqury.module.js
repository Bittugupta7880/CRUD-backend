let mongoose=require("mongoose");

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true

    },
    email:{
        type:String,
        required:true,
        unique:true,
         lowercase: true, // auto-convert to lowercase
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      "Please provide a valid email address"
    ]
    },
    phone:{
        type:String,
        required:true
    },
    message:{
        type:String,
        required:true
    }
});

module.exports=mongoose.model("User",userSchema);

