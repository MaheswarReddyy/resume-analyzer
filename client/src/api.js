import axios from "axios";

const API = "http://127.0.0.1:5000/api/resume";

export const uploadResume = async (formData) => {
  try {
    const res = await axios.post(`${API}/upload`, formData);
    return res.data;
  } catch (error) {
    console.error("API Error:", error);
    return null;
  }
};