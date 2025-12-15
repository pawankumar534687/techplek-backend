import mongoose from "mongoose";


const UserSchema  = mongoose.Schema({
    email :{
        type: String,
        required: true,
        unique : true,
        trim: true
    },
    password:{
        type: String,
        required: true,
        minlength: 8,
    },
    role:{
        type: String,
        enum: ["user", "admin", "manager"],
        default: "user",
    }

},{ timestamps: true })

const User  = mongoose.model("User", UserSchema)

export default User;