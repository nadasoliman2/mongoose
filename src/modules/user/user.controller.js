import { Router } from "express";
import {register,login ,updateuser,deleteuser,getuser} from './user.service.js'

const router=Router()


router.post('/signup',async (req,res,next)=>{
const  result = await register(req.body)
return res.status(201).json({message:"User added successfully"})
})
router.post('/login',async(req,res,next)=>{

    try {
        const token = await login(req.body)

        return res.status(200).json({
            message: "Login successful",
            token
        })

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    
} })

router.patch("/", async (req, res) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Token missing or invalid" });
        }

        const token = authHeader.split(" ")[1];

        const update_data = await updateuser(req.body, token);

        return res.json({ message: "Updated successfully"});
    } catch (error) {
        return res.status(400).json({
            message: error.message
        }
    );
    }
});

router.delete("/",async(req,res)=>{
        try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Token missing or invalid" });
        }

        const token = authHeader.split(" ")[1];

        const delete_user = await deleteuser(token);

        return res.json({ message: "user deleted successfully"});
    } catch (error) {
        return res.status(400).json({
            message: error.message
        }
    );
    }
})
router.get("/", async (req, res) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Token missing or invalid" });
        }

        const token = authHeader.split(" ")[1];

        const get_user = await getuser(token);

        return res.json(get_user);
    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
});

export default router