const Team = require("../models/Team");
const Project = require("../models/Project");
const Task = require("../models/Task");

const getDashboard = async (req, res) => {
  try {
    const totalTeams = await Team.countDocuments({
      owner: req.user._id,
    });

    const totalProjects = await Project.countDocuments({
      owner: req.user._id,
    });

    const totalTasks = await Task.countDocuments({
      assignedTo: req.user._id,
    });

    const todoTasks = await Task.countDocuments({
      assignedTo: req.user._id,
      status: "Todo",
    });

    const inProgressTasks = await Task.countDocuments({
      assignedTo: req.user._id,
      status: "In Progress",
    });

    const completedTasks = await Task.countDocuments({
      assignedTo: req.user._id,
      status: "Done",
    });

    res.status(200).json({
      success: true,
      dashboard: {
        totalTeams,
        totalProjects,
        totalTasks,
        todoTasks,
        inProgressTasks,
        completedTasks,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboard,
};