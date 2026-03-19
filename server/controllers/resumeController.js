const parsePDF = require("../utils/pdfParser");
const fs = require("fs");

exports.uploadResume = async (req, res) => {
  try {
    const filePath = req.file.path;
    const jobDescription = req.body.jobDescription || "";

    const resumeText = await parsePDF(filePath);
    fs.unlinkSync(filePath);

    const normalize = (text) =>
      text.toLowerCase().replace(/[^a-z0-9]/g, " ");

    const resumeClean = normalize(resumeText);
    const jdClean = normalize(jobDescription);

    const skillsList = [
      "react", "node", "javascript", "sql", "mongodb", "express",
      "api", "rest", "html", "css", "python", "java", "git",
      "frontend", "backend", "fullstack", "full stack", "web",
      "database", "typescript", "angular", "vue", "docker",
      "aws", "linux", "mysql", "postgresql", "redux", "nextjs",
      "development", "developer", "software", "engineering",
      "problem solving", "scalable", "applications", "technologies"
    ];

    const jdSkills = skillsList.filter(skill => jdClean.includes(skill));
    const matched = jdSkills.filter(skill => resumeClean.includes(skill));
    const missing = jdSkills.filter(skill => !resumeClean.includes(skill));

    const score = jdSkills.length === 0
      ? 50
      : Math.round((matched.length / jdSkills.length) * 100);

    console.log("JD Skills:", jdSkills);
    console.log("Matched:", matched);
    console.log("Score:", score);

    const suggestions = [];

    if (!resumeClean.includes("project")) {
      suggestions.push("Add at least 1-2 projects with descriptions");
    }
    if (!/\d+/.test(resumeText)) {
      suggestions.push("Add measurable results (e.g. improved performance by 30%)");
    }
    if (!resumeClean.includes("intern") && !resumeClean.includes("experience")) {
      suggestions.push("Include internship or work experience");
    }
    if (missing.length > 0) {
      suggestions.push(`Try adding skills like: ${missing.slice(0, 3).join(", ")}`);
    }

    res.json({ score, missingSkills: missing, suggestions });

  } catch (err) {
    console.error("Controller error:", err);
    res.status(500).json({ error: "Server error" });
  }
};