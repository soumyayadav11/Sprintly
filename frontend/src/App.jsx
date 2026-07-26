import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import Dashboard from "./pages/dashboard/Dashboard";
import Teams from "./pages/teams/Teams";
import Projects from "./pages/projects/Projects";
import Tasks from "./pages/tasks/Tasks";
import Kanban from "./pages/kanban/Kanban";
import Profile from "./pages/profile/Profile";

const App = () => {
  const token = localStorage.getItem("token");

  return (
    <Routes>
      {/* Login */}
      <Route
        path="/login"
        element={token ? <Navigate to="/dashboard" /> : <Login />}
      />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={token ? <Dashboard /> : <Navigate to="/login" />}
      />

      {/* Teams */}
      <Route
        path="/teams"
        element={token ? <Teams /> : <Navigate to="/login" />}
      />

      {/* Projects */}
      <Route
        path="/projects"
        element={token ? <Projects /> : <Navigate to="/login" />}
      />

      {/* Tasks */}
      <Route
        path="/tasks"
        element={token ? <Tasks /> : <Navigate to="/login" />}
      />

      {/* Kanban */}
      <Route
        path="/kanban"
        element={token ? <Kanban /> : <Navigate to="/login" />}
      />

      {/* Profile */}
      <Route
        path="/profile"
        element={token ? <Profile /> : <Navigate to="/login" />}
      />

      {/* Home */}
      <Route
        path="/"
        element={
          token ? <Navigate to="/dashboard" /> : <Navigate to="/login" />
        }
      />

      {/* Unknown Routes */}
      <Route
        path="*"
        element={
          token ? <Navigate to="/dashboard" /> : <Navigate to="/login" />
        }
      />
    </Routes>
  );
};

export default App;