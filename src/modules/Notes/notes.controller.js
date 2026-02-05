import { Router } from "express";
const router = Router()
import {deleteAllNotes,getbytitle,getwithuser,getbycontent,getnotebyID,paginateNotes, createnotes,updatenote,replaceNote,updatedAll,deleteNote} from "./notes.service.js";
router.post('/',async(req,res,next)=>{
   try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Token missing or invalid" });
        }

        const token = authHeader.split(" ")[1];

const create = await createnotes(req.body,token)

        return res.json({message:"Note created"});
    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
})
router.patch("/all", async (req, res) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Token missing or invalid" });
        }

        const token = authHeader.split(" ")[1];

     
        const { title } = req.body;
        if (!title) return res.status(400).json({ message: "New title is required" });

        const updatedNotes = await updatedAll(title, token);

        return res.json({
            message: "All notes updated successfully",
       
        });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});
router.get('/note-by-content', async(req,res)=>{
 try {
        const token = req.headers.authorization.split(" ")[1];
        const data = await getbycontent( req.query, token);
        return res.json(data);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});

router.get('/note-with-user', async(req,res)=>{
 try {
        const token = req.headers.authorization.split(" ")[1];
        const data = await getwithuser( token);
        return res.json(data);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});
router.get('/aggregate', async(req,res)=>{
 try {
        const token = req.headers.authorization.split(" ")[1];
        const data = await getbytitle( req.query,token);
        return res.json(data);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});

router.delete("/", async (req, res) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Token missing or invalid" });
        }

        const token = authHeader.split(" ")[1];

        const result = await deleteAllNotes(token);

        return res.json({
            message: "All notes deleted successfully",
            deletedCount: result.deletedCount
        });

    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});

router.patch('/:noteid', async(req,res)=>{
 try {
        const token = req.headers.authorization.split(" ")[1];
        const update_data = await updatenote(req.body, req.params.noteid, token);
        return res.json({ message: "Note updated successfully", data: update_data });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});

router.put("/replace/:noteId", async (req, res) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Token missing or invalid" });
        }

        const token = authHeader.split(" ")[1];

        const replacedNote = await replaceNote(req.params.noteId, req.body, token);

        return res.json({
            message: "Note replaced successfully",
            note: replacedNote
        });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});
router.delete('/:noteid', async(req,res)=>{
 try {
        const token = req.headers.authorization.split(" ")[1];
        const update_data = await deleteNote( req.params.noteid, token);
        return res.json({ message: "Note delete successfully" });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});
router.get("/paginate-sort", async (req, res) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Token missing or invalid" });
        }

        const token = authHeader.split(" ")[1];

        const { page , limit } = req.query;

        const result = await paginateNotes(page, limit, token);

        return res.json(result);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});
router.get('/:noteid', async(req,res)=>{
 try {
        const token = req.headers.authorization.split(" ")[1];
        const data = await getnotebyID( req.params.noteid, token);
        return res.json(data);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});

export default router