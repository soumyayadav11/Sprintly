const Project = require("../models/Project");

// ===========================
// Create Project
// ===========================
const createProject = async (req, res) => {
  try {
    const {
      title,
      description,
      teams,
      priority,
      status,
      deadline,
    } = req.body;

    const project = await Project.create({
      title,
      description,
      teams,
      priority,
      status,
      deadline,
      owner: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      project,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===========================
// Get My Projects
// ===========================
const getMyProjects = async (req, res) => {
  try {
    console.log("========== PROJECT API ==========");
    console.log("Logged User:", req.user);
    console.log("User ID:", req.user._id);

    const projects = await Project.find({
      owner: req.user._id,
    })
      .populate("teams", "name")
      .populate("owner", "name email");

    console.log("Projects Returned:", projects.length);
    console.log(projects);

    res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===========================
// Update Project
// ===========================
const updateProject = async (req, res) => {
  try {
    const {
      title,
      description,
      teams,
      priority,
      status,
      deadline,
    } = req.body;

    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    project.title = title;
    project.description = description;
    project.teams = teams;
    project.priority = priority;
    project.status = status;
    project.deadline = deadline;

    await project.save();

    res.status(200).json({
      success: true,
      message: "Project updated successfully",
      project,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===========================
// Delete Project
// ===========================
const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    await project.deleteOne();

    res.status(200).json({
      success: true,
      message: "Project deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createProject,
  getMyProjects,
  updateProject,
  deleteProject,
};