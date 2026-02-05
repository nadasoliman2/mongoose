import bcrypt from "bcryptjs"
import CryptoJS from "crypto-js"
import { UserModel } from "../../DB/model/user.model.js"
import jwt from "jsonwebtoken"

export const register = async (inputs) => {

    const { email, password, phone } = inputs

    const finduser = await UserModel.findOne({ email })
    if (finduser) {
        throw new Error('User already exists')
    }


    const hashedPassword = await bcrypt.hash(password, 10)

 
    const encryptedPhone = CryptoJS.AES.encrypt(
        phone,
        process.env.SECRET_KEY
    ).toString()

    const result = await UserModel.create({
        ...inputs,
        password: hashedPassword,
        phone: encryptedPhone
    })

    return result
}

export const login = async (inputs)=>{
    const {email,password}=inputs;
    const user =await UserModel.findOne({email})
    if(!user){
throw new Error(
    'Invalid email or password',{cause:{status:404}}
)
    }
 const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
        throw new Error('Invalid email or password')
    }

    const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    )

    return token
}
export const updateuser = async(inputs,token)=>{
    const {email} = inputs
    const finduser = await UserModel.findOne({email})
    if(finduser){
              throw new Error('User already exists')

    }
const { userId } = jwt.verify(token, process.env.JWT_SECRET);
const findbyid = await UserModel.findById(userId)
if(!findbyid){
                  throw new Error('User not found')

}
    const update_data = await UserModel.updateOne({_id:userId},{
        $set:inputs
    })
    return update_data
}
export const deleteuser = async(token)=>{
    const { userId } = jwt.verify(token, process.env.JWT_SECRET);

const deleted = await UserModel.findByIdAndDelete(userId)
if(!deleted){
           throw new Error('User not found')
 
}
return deleted
}
export const getuser = async (token) => {
    const { userId } = jwt.verify(token, process.env.JWT_SECRET);
    const finduser = await UserModel.findById(userId);
    if (!finduser) {
        throw new Error('User not found');
    }
    return finduser; 
}
