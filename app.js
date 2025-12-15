import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import dbConnection from "./db/dbConnection.js";
import user from "./routes/user.route.js"
import project from "./routes/project.route.js"
dotenv.config();
const app = express()




const allowedOrigins = [
  "http://localhost:5173",
  "https://techplek.vercel.app"
];

app.use(cors({
  origin: allowedOrigins,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));


app.use(express.json());       
app.use(express.urlencoded({ extended: true }));

app.get("/", (req,res)=>{
    res.send("working")
})

app.use("/api", user)
app.use("/api", project)

app.use((err,req,res,next) =>{
    const status = err.status || 500;
    const message  = err.message || "Somthing went wrong"
    res.status(status).json({err : message})
})


const port = process.env.PORT
const runServer = async () =>{
    try {
        await dbConnection()
        app.listen(port, () =>{
            console.log(`server running port ${port}`)
        })
    } catch (error) {
        console.log(error)
    }

}

runServer()

