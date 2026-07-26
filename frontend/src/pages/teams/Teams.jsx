import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import TeamCard from "../../components/TeamCard";
import CreateTeamModal from "../../components/CreateTeamModal";

const Teams = () => {
  const [teams, setTeams] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await axios.get(
        "http://localhost:5000/api/team/my-teams",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTeams(data.teams);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div
        style={{
          flex: 1,
          background: "#f5f7fb",
          minHeight: "100vh",
        }}
      >
        <Navbar />

        <div style={{ padding: "30px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "30px",
            }}
          >
            <h1>Teams</h1>

            <button
              onClick={() => setShowModal(true)}
              style={{
                padding: "12px 20px",
                background: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              + Create Team
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
              gap: "20px",
            }}
          >
            {teams.map((team) => (
              <TeamCard key={team._id} team={team} />
            ))}
          </div>
        </div>

        {showModal && (
          <CreateTeamModal
            closeModal={() => setShowModal(false)}
            refreshTeams={fetchTeams}
          />
        )}
      </div>
    </div>
  );
};

export default Teams;