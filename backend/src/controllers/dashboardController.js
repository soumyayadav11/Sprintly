const Team = require("../models/Team");
const Project = require("../models/Project");
const Task = require("../models/Task");

const getDashboard = async (req, res) => {
  try {
    console.log("========== DASHBOARD ==========");
    console.log("Logged In User:");
    console.log(req.user);
    console.log("User ID:", req.user._id);

    // Teams
    const totalTeams = await Team.countDocuments({
      owner: req.user._id,
    });

    console.log("Total Teams:", totalTeams);

    // Projects
    const projects = await Project.find({
      owner: req.user._id,
    });

    console.log("Projects Found:", projects.length);
    console.log(projects);

    const totalProjects = projects.length;

    // Project IDs
    const projectIds = projects.map((project) => project._id);

    console.log("Project IDs:", projectIds);

    // Tasks
    const tasks = await Task.find({
      project: { $in: projectIds },
    });

    console.log("Tasks Found:", tasks.length);
    console.log(tasks);

    const totalTasks = tasks.length;

    const todoTasks = tasks.filter(
      (task) => task.status === "Todo"
    ).length;

    const inProgressTasks = tasks.filter(
      (task) => task.status === "In Progress"
    ).length;

    const completedTasks = tasks.filter(
      (task) => task.status === "Completed"
    ).length;

    console.log("Todo:", todoTasks);
    console.log("In Progress:", inProgressTasks);
    console.log("Completed:", completedTasks);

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
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboard,
};