import axios from "axios";

const API = "http://localhost:5000/api/project";

const getToken = () => localStorage.getItem("token");

export const getMyProjects = async () => {
  const { data } = await axios.get(`${API}/my-projects`, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  return data;
};

export const createProject = async (projectData) => {
  const { data } = await axios.post(
    `${API}/create`,
    projectData,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    }
  );

  return data;
};
export const getMyTeams = async () => {
  const { data } = await axios.get(
    "http://localhost:5000/api/team/my-teams",
    {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    }
  );

  return data;
};