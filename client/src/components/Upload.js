import React, { useState } from "react";
import { uploadResume } from "../api";

function Upload({ setResult }) {
  const [jobDesc, setJobDesc] = useState("");

  const handleUpload = async (e) => {
    console.log("UPLOAD TRIGGERED");

    const file = e.target.files[0];

    if (!file) {
      console.log("No file selected");
      return;
    }

    console.log("File selected:", file.name);
    console.log("Job Description:", jobDesc);

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("jobDescription", jobDesc);

    try {
      console.log("Sending request to backend...");

      const data = await uploadResume(formData);

      console.log("Response received:", data);

      if (data) {
        setResult(data);
      } else {
        console.log("No data received from backend");
      }
    } catch (error) {
      console.error("UPLOAD ERROR:", error);
    }
  };

  return (
    <div>
      <h3>Paste Job Description</h3>

      <textarea
        rows="5"
        cols="50"
        placeholder="Enter job description..."
        value={jobDesc}
        onChange={(e) => setJobDesc(e.target.value)}
      />

      <br /><br />

      <input type="file" onChange={handleUpload} />
    </div>
  );
}

export default Upload;