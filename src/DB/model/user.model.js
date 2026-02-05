export const users =[]
import mongoose from 'mongoose';
export const userSchema= mongoose.Schema(
    {
name:{
    type:String,
    required:true
}
,email:{
     required:true,
         type:String,
unique:true
},
password:{     required:true,
         type:String,}
,phone:{
         required:[true,'phone is required'],
         type:String,

},
age:{
    type:Number,
    min:[18,'Age must be at least 18'],
        max:[60,'Age must be at most 60'],
        required:true

    
}
    },
    {
        strict:true,
    autoIndex:true
    }
)

  export const UserModel = mongoose.models.User ||  mongoose.model("User",userSchema)

