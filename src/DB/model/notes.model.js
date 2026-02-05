import mongoose from "mongoose";

export const noteschema = mongoose.Schema(
    {
        content:{
            required:true,
            type:String
        },
        title:{
                required:true,
            type:String,
            validate:{
                validator: function(value){
                    return value !== value.toUpperCase()
                },
                message:'Title must not be entirely uppercase'
            }
        }
        ,
        
        userId : {
            type: mongoose.Schema.Types.ObjectId ,
        ref:'User',required:true}
        }
    ,{
   strict:true,
    timestamps:true,
    autoIndex:true
    }
)
export const NotesModel = mongoose.model.Note || mongoose.model("Note",noteschema)