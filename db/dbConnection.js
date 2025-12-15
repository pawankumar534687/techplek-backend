import mongoose from "mongoose";


const dbConnection = async () =>{
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/TechPlek');
        console.log("db connection successfully")
    } catch (error) {
        console.log(error)
    }
}


export default dbConnection 