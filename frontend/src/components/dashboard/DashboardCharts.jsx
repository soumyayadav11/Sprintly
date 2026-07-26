import { useEffect, useState } from "react";
import axios from "axios";

import ProjectProgressChart from "./charts/ProjectProgressChart";
import TaskStatusChart from "./charts/TaskStatusChart";

const DashboardCharts = () => {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchProjects();
    fetchTasks();
  }, []);

  const fetchProjects = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await axios.get(
        "http://localhost:5000/api/project/my-projects",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("PROJECTS");
      console.log(data.projects);

      setProjects(data.projects);

    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await axios.get(
        "http://localhost:5000/api/task/my-tasks",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("TASKS");
      console.log(data.tasks);

      setTasks(data.tasks);

    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(450px,1fr))",
        gap: "25px",
        marginTop: "30px",
      }}
    >
      <ProjectProgressChart projects={projects} />
      <TaskStatusChart tasks={tasks} />
    </div>
  );
};

export default DashboardCharts;