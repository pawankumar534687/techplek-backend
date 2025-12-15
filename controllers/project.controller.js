import Project from "../models/project.schema.js";
import ExpressError from "../utils/ExpressError.js";


const createProject  = async (req, res,next) =>{
    const {title,description} = req.body;
  

    if(!title || !description){
        return next(new ExpressError(400, "All feilds are required"))
    }
    const project  = new Project({
        title,
        description,
        createdBy: req.user.id
    })

    await project.save();

    res.status(201).json({message : "Project created succssfully"})

}

const getDataById = async (req,res,next) =>{
    const {id} = req.params 
    const project  = await Project.findById(id)

    if(!project){
        return next(new ExpressError(404, "Project Not Found"))
    }

    res.json(project)
}

const updateProject = async (req, res, next) => {
  const { id } = req.params;
  const { title, description } = req.body;

  if (!title || !description) {
    return next(new ExpressError(400, "All fields are required"));
  }

  const project = await Project.findById(id);

  if (!project) {
    return next(new ExpressError(404, "Project not found"));
  }

  
 

  project.title = title;
  project.description = description;

  await project.save();

  res.status(200).json({
    message: "Project updated successfully",
    project
  });
};

const deleteproject = async (req, res, next) => {
    const {
        id
    } = req.params
    const project = await Project.findById(id)
    if (!project) {
        return next(new ExpressError(404, "project not found"))

    }
   
    await Project.findByIdAndDelete(id);
    res.status(200).json({
        message: "Project Deleted successfully"
    })
}

const getAllProject = async (req, res) => {
  const projects = await Project.find()
    .populate("createdBy", "email role");

  res.json(projects);
};



export {createProject,getDataById, deleteproject, getAllProject,updateProject}