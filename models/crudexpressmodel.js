const mongoose=require("mongoose")
const contactschema=mongoose.Schema(
    {
        firstname:{
            type:String
        },
        lastname:{
            type:String
        },
        email:{
            type:String
        },
        phone:{
            type:String
        },
        address:{
            type:String
        }
    }
)
const contact =mongoose.model("Contact",contactschema)
module.exports=contact