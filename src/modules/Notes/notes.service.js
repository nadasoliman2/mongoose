import { NotesModel } from "../../DB/model/notes.model.js";
import jwt from "jsonwebtoken"
import {mongoose} from "mongoose"
export const createnotes = async(inputs, token)=>{

    const { userId } = jwt.verify(token, process.env.JWT_SECRET);
    const create = await NotesModel.create({...inputs,userId
    })
    return create
}
export const updatenote = async (inputs, id, token) => {

    const { userId } = jwt.verify(token, process.env.JWT_SECRET);


    const update_notes = await NotesModel.findById(id);

    if (!update_notes) {
        throw new Error('Note not found');
    }

    if (update_notes.userId.toString() !== userId) {
        throw new Error("You are not the owner");
    }

    for (let key in inputs) {
        update_notes[key] = inputs[key];
    }

    await update_notes.save();

    return update_notes;
};
export const  replaceNote =async (id, newData, token) => {
    const { userId } = jwt.verify(token, process.env.JWT_SECRET);


    const note = await NotesModel.findById(id);
    if (!note) {
        throw new Error("Note not found");
    }

    if (note.userId.toString() !== userId) {
        throw new Error("You are not the owner");
    }

 
    const replacedNote = await NotesModel.findOneAndUpdate(
        { _id: id },
        newData,
        { new: true, overwrite: true } 
    );

    return replacedNote;
}
export const updatedAll = async (newTitle, token) => {
    const { userId } = jwt.verify(token, process.env.JWT_SECRET);

    const notes = await NotesModel.find({ userId });
    if (!notes || notes.length === 0) {
        throw new Error("Notes not found");
    }

    // تحديث كل الملاحظات الخاصة بالمستخدم
    const updated = await NotesModel.updateMany(
        { userId },           // شرط ownership
        { $set: { title: newTitle } }  // فقط العنوان
    );

    return updated;
};
export const deleteNote = async (id, token) => {
    const { userId } = jwt.verify(token, process.env.JWT_SECRET);

    const deletedNote = await NotesModel.findOneAndDelete({
        _id: id,
        userId: userId 
    });

    if (!deletedNote) {
        const noteExists = await NotesModel.findById(id);
        if (!noteExists) {
            throw new Error("Note not found");
        } else {
            throw new Error("You are not the owner");
        }
    }

    return deletedNote;
};

export const paginateNotes = async (page , limit , token) => {
    const { userId } = jwt.verify(token, process.env.JWT_SECRET);

    page = parseInt(page);
    limit = parseInt(limit);

    const totalNotes = await NotesModel.countDocuments({ userId });
    if (totalNotes === 0) {
        throw new Error("No notes found for this user");
    }

    const notes = await NotesModel.find({ userId })
        .sort({ createdAt: -1 })         
        .skip((page - 1) * limit)        
        .limit(limit);               

    return {
        total: totalNotes,
        page,
        limit,
        notes
    };
};
export const getnotebyID = async (id, token) => {
    const { userId } = jwt.verify(token, process.env.JWT_SECRET);

            const noteExists = await NotesModel.findById(id);
 if(!noteExists.userId == userId){
                throw new Error("you are not the owner");

 }


        if (!noteExists) {
            throw new Error("Note not found");
        } 

    

    return noteExists;
};
export const getbycontent = async(content,token)=>{
        const { userId } = jwt.verify(token, process.env.JWT_SECRET);

            const noteExists = await NotesModel.findOne({...content,userId});
               if (!noteExists) {
            throw new Error("Note not found");
        } 
return noteExists
}
export const getwithuser = async(token)=>{
        const { userId } = jwt.verify(token, process.env.JWT_SECRET);

            const noteExists = await NotesModel.find({userId}).populate("userId","email")

return noteExists
}
export const getbytitle = async(content,token)=>{
        const { userId } = jwt.verify(token, process.env.JWT_SECRET);

            const noteExists = await NotesModel.aggregate([
           { $match:    {...content, userId: new mongoose.Types.ObjectId(userId)}
            },{
                $lookup:{
                    as:"user",
                    from:"users",
                    localField:"userId",
                    foreignField:"_id",
                    pipeline: [   
                {
                    $project: {
                        email: 1,
                        name: 1,
                        _id:0
                    }
                }
            ]
                }
            }
            ]);

return noteExists
}
export const deleteAllNotes = async (token) => {
    const { userId } = jwt.verify(token, process.env.JWT_SECRET);

    const result = await NotesModel.deleteMany({ userId });

    if (result.deletedCount === 0) {
        throw new Error("No notes found for this user");
    }

    return result;
};
