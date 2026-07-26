import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import DashboardCard from "../../components/DashboardCard";

import DashboardStats from "../../components/dashboard/DashboardStats";
import DashboardCharts from "../../components/dashboard/DashboardCharts";

const Dashboard = () => {
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await axios.get(
        "http://localhost:5000/api/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setDashboard(data.dashboard);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        background: "#f5f7fb",
        minHeight: "100vh",
      }}
    >
      <Sidebar />

      <div
        style={{
          flex: 1,
        }}
      >
        <Navbar />

        <div
          style={{
            padding: "30px",
          }}
        >
          {/* Welcome */}
          <div
            style={{
              marginBottom: "30px",
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: "32px",
                color: "#1e293b",
              }}
            >
              Welcome Back 👋
            </h1>

            <p
              style={{
                marginTop: "8px",
                color: "#64748b",
              }}
            >
              Here's an overview of your workspace.
            </p>
          </div>

          {/* New Dashboard Stats */}
          <DashboardStats />

          {/* Charts */}
          <div
            style={{
              marginTop: "35px",
            }}
          >
            <DashboardCharts />
          </div>

          {/* Existing Dashboard Cards */}
          {dashboard && (
            <>
              <h2
                style={{
                  marginTop: "40px",
                  marginBottom: "20px",
                  color: "#1e293b",
                }}
              >
                Workspace Statistics
              </h2>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit,minmax(220px,1fr))",
                  gap: "20px",
                }}
              >
                <DashboardCard
                  title="Teams"
                  value={dashboard.totalTeams}
                />

                <DashboardCard
                  title="Projects"
                  value={dashboard.totalProjects}
                />

                <DashboardCard
                  title="Tasks"
                  value={dashboard.totalTasks}
                />

                <DashboardCard
                  title="Todo"
                  value={dashboard.todoTasks}
                />

                <DashboardCard
                  title="In Progress"
                  value={dashboard.inProgressTasks}
                />

                <DashboardCard
                  title="Completed"
                  value={dashboard.completedTasks}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;