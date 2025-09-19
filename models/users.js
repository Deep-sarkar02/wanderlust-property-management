// step: 1/1 --> this is users.js
const mongoose = require("mongoose")
const schema = mongoose.Schema;
const p_l_m = require("passport-local-mongoose")
const userschema= new schema(
    {
        email : {
            type : String,
            required : true,
        },
        // p_l_m will automatically add one username for the email and also salt them
        // so we only define  the only since the pass and the username will be defined by plm
    }
)
//for thsis we need to do this
userschema.plugin(p_l_m) // it will do the hashing salting and all other stuffs 
module.exports = mongoose.model("User" , userschema);
