import ExpressError from "../utils/ExpressError.js"
import User from "../models/user.schema.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const signup  = async (req, res, next) =>{
    const {email, password, role} = req.body;
    

    if(!email || !password){
        return next(new ExpressError(400, "All feilds are required"))
    
    }

    const exist = await User.findOne({email})

    if(exist){
        return next(new ExpressError(400, "User Allready exist"))
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user  = new User({
        email,
        password: hashedPassword,
        role
    })

    await user.save()


    res.status(201).json({message : "User Created successfully"})

}

const login = async (req,res,next) =>{
    const {email,password} = req.body
    if(!email || !password){
        return next(new ExpressError(400, "All feilds are required"))
    }
    
    const user  = await User.findOne({email})

    if(!user){
        return next(new ExpressError(404, "User Not Found"))
    }

    const match = bcrypt.compare(password, user.password)

    if(!match){
        return next(new ExpressError(400, "email or password wrong"))
    }

    const token  = jwt.sign(
        {
            id: user._id,
            email : user.email,
            role: user.role
        },
        process.env.JWT_SECRET,
        {expiresIn : "7d"}
    )

    res.status(200).json({message: "Login successfully", token})

}

const allUsers = async (req,res) =>{
    const alluser = await User.find()
    res.json(alluser)
}

const deleteUser  = async (req,res) =>{
    const {id} = req.params;
    const user = await User.findByIdAndDelete(id)
    if(!user){
        return next(new ExpressError(404, "User Not Found"))
    }
    res.status(200).json({message : "User deleted successfully"})
}

export {signup, login, allUsers,deleteUser}