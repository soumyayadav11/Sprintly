import { useState } from "react";
import axios from "axios";
import MemberList from "./MemberList";
import AddMember from "./AddMember";
import DeleteTeamModal from "./DeleteTeamModal";

const TeamCard = ({ team }) => {
  const [editing, setEditing] = useState(false);
  const [teamName, setTeamName] = useState(team.name);
  const [teamDescription, setTeamDescription] = useState(team.description);

  const updateTeam = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/team/${team._id}`,
        {
          name: teamName,
          description: teamDescription,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Team Updated Successfully!");
      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "18px",
        padding: "28px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
        gap: "22px",
      }}
    >
      {/* Team Name */}
      <div>
        <h2
          style={{
            margin: 0,
            fontSize: "26px",
            color: "#1e293b",
            fontWeight: "700",
          }}
        >
          {team.name}
        </h2>

        <p
          style={{
            marginTop: "8px",
            color: "#64748b",
            fontSize: "15px",
            lineHeight: "1.6",
          }}
        >
          {team.description}
        </p>

        <button
          onClick={() => setEditing(!editing)}
          style={{
            background: "#f59e0b",
            color: "#fff",
            border: "none",
            padding: "8px 14px",
            borderRadius: "8px",
            cursor: "pointer",
            marginTop: "12px",
            fontWeight: "600",
          }}
        >
          ✏️ Edit Team
        </button>

        {editing && (
          <div
            style={{
              marginTop: "15px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <input
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Team Name"
              style={{
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />

            <textarea
              value={teamDescription}
              onChange={(e) => setTeamDescription(e.target.value)}
              placeholder="Description"
              rows={3}
              style={{
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />

            <button
              onClick={updateTeam}
              style={{
                background: "#2563eb",
                color: "#fff",
                border: "none",
                padding: "10px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Save Changes
            </button>
          </div>
        )}
      </div>

      <hr
        style={{
          border: "none",
          borderTop: "1px solid #e2e8f0",
          margin: 0,
        }}
      />

      {/* Owner */}
      <div>
        <p
          style={{
            margin: 0,
            fontSize: "13px",
            color: "#64748b",
            fontWeight: "600",
            marginBottom: "6px",
          }}
        >
          Team Owner
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "50%",
              background: "#2563eb",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "700",
              fontSize: "16px",
            }}
          >
            {team.owner?.name?.charAt(0).toUpperCase()}
          </div>

          <div>
            <div
              style={{
                fontSize: "17px",
                fontWeight: "600",
                color: "#1e293b",
              }}
            >
              {team.owner?.name}
            </div>

            <span
              style={{
                background: "#2563eb",
                color: "#fff",
                padding: "3px 10px",
                borderRadius: "20px",
                fontSize: "11px",
                fontWeight: "600",
              }}
            >
              OWNER
            </span>
          </div>
        </div>
      </div>

      {/* Members */}
      <MemberList team={team} />

      <AddMember team={team} />

<div
  style={{
    textAlign: "center",
    color: "#64748b",
    fontSize: "14px",
    borderTop: "1px solid #e2e8f0",
    paddingTop: "15px",
  }}
>
  <DeleteTeamModal team={team} />
  Total Members: <strong>{team.members.length}</strong>
</div>
    </div>
  );
};

export default TeamCard;