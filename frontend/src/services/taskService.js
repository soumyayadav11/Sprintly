import axios from "axios";

const API = "http://localhost:5000/api/task";

const getToken = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

// Get All Tasks
export const getAllTasks = async () => {
  const { data } = await axios.get(
    `${API}/all`,
    getToken()
  );

  return data.tasks;
};

// Get My Tasks
export const getMyTasks = async () => {
  const { data } = await axios.get(
    `${API}/my-tasks`,
    getToken()
  );

  return data.tasks;
};

// Create Task
export const createTask = async (taskData) => {
  const { data } = await axios.post(
    `${API}/create`,
    taskData,
    getToken()
  );

  return data;
};

// Update Task
export const updateTask = async (id, taskData) => {
  const { data } = await axios.put(
    `${API}/${id}`,
    taskData,
    getToken()
  );

  return data;
};

// Delete Task
export const deleteTask = async (id) => {
  const { data } = await axios.delete(
    `${API}/${id}`,
    getToken()
  );

  return data;
};