import axios from "axios";

const API = "https://resume-analyzer-backend-3bhq.onrender.com/api/resume";

export const uploadResume = async (formData) => {
  try {
    const res = await axios.post(`${API}/upload`, formData);
    return res.data;
  } catch (error) {
    console.error("API Error:", error);
    return null;
  }
};