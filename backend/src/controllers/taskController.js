const Task = require("../models/Task");
const Project = require("../models/Project");

// ======================================
// Update Project Progress
// ======================================
const updateProjectProgress = async (projectId) => {
  const totalTasks = await Task.countDocuments({
    project: projectId,
  });

  const completedTasks = await Task.countDocuments({
    project: projectId,
    status: "Completed",
  });

  console.log("================================");
  console.log("Project:", projectId.toString());
  console.log("Total Tasks:", totalTasks);
  console.log("Completed Tasks:", completedTasks);

  let progress = 0;

  if (totalTasks > 0) {
    progress = Math.round((completedTasks / totalTasks) * 100);
  }

  console.log("Progress:", progress);

  await Project.findByIdAndUpdate(projectId, { progress });

  console.log("Updated Successfully");
};

// ======================================
// Create Task
// ======================================
const createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      project,
      assignedTo,
      priority,
      dueDate,
      status,
    } = req.body;

    const projectExists = await Project.findById(project);

    if (!projectExists) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    const task = await Task.create({
      title,
      description,
      project,
      assignedTo,
      createdBy: req.user._id,
      priority,
      dueDate,
      status,
    });

    await updateProjectProgress(project);

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// Get My Tasks
// ======================================
const getMyTasks = async (req, res) => {
  try {
    const projects = await Project.find({
      owner: req.user._id,
    });

    const projectIds = projects.map((project) => project._id);

    const tasks = await Task.find({
      project: { $in: projectIds },
    })
      .populate("project", "title")
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });
console.log("========== TASKS ==========");

tasks.forEach(task => {
  console.log(task.title, "=>", task.status);
});
    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// Get All Tasks
// ======================================
const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate("project", "title")
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// Update Task
// ======================================
const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    await updateProjectProgress(updatedTask.project);

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      task: updatedTask,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// Delete Task
// ======================================
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    const projectId = task.project;

    await task.deleteOne();

    await updateProjectProgress(projectId);

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createTask,
  getMyTasks,
  getAllTasks,
  updateTask,
  deleteTask,
};