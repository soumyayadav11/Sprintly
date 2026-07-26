import { useEffect, useState } from "react";
import axios from "axios";

import { FaFolderOpen, FaUsers, FaTasks, FaUser } from "react-icons/fa";
import StatCard from "./StatCard";

const DashboardStats = () => {
  const [stats, setStats] = useState({
    projects: 0,
    teams: 0,
    tasks: 0,
    members: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      // Fetch separately so one failure doesn't stop everything
      const projectRes = await axios.get(
        "http://localhost:5000/api/project/my-projects",
        { headers }
      );

      const teamRes = await axios.get(
        "http://localhost:5000/api/team/my-teams",
        { headers }
      );

      const taskRes = await axios.get(
        "http://localhost:5000/api/task/my-tasks",
        { headers }
      );

      const projects = projectRes.data.projects || [];
      const teams = teamRes.data.teams || [];
      const tasks = taskRes.data.tasks || [];

      // Count unique members
      const memberIds = new Set();

      teams.forEach((team) => {
        (team.members || []).forEach((member) => {
          memberIds.add(member._id);
        });
      });
console.log("Projects API:", projectRes.data);
console.log("Teams API:", teamRes.data);
console.log("Tasks API:", taskRes.data);
      setStats({
        projects: projects.length,
        teams: teams.length,
        tasks: tasks.length,
        members: memberIds.size,
      });

      console.log("Projects:", projects);
      console.log("Teams:", teams);
      console.log("Tasks:", tasks);
    } catch (error) {
      console.log("Dashboard Stats Error");
      console.log(error.response?.status);
      console.log(error.response?.data);
      console.log(error.message);
    }
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
        gap: "20px",
      }}
    >
      <StatCard
        title="Projects"
        value={stats.projects}
        icon={<FaFolderOpen />}
        color="#2563eb"
      />

      <StatCard
        title="Teams"
        value={stats.teams}
        icon={<FaUsers />}
        color="#10b981"
      />

      <StatCard
        title="Tasks"
        value={stats.tasks}
        icon={<FaTasks />}
        color="#f59e0b"
      />

      <StatCard
        title="Members"
        value={stats.members}
        icon={<FaUser />}
        color="#8b5cf6"
      />
    </div>
  );
};

export default DashboardStats;