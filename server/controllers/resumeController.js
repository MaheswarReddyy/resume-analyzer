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

    // 🔥 SKILL MAP (SMART MATCHING)
    const skillMap = {
      react: ["react", "reactjs"],
      node: ["node", "nodejs", "node js"],
      javascript: ["javascript", "js"],
      sql: ["sql", "mysql", "postgresql"],
      mongodb: ["mongodb", "mongo"],
      express: ["express", "expressjs"],
      api: ["api", "apis"],
      rest: ["rest", "rest api", "rest apis"],
      html: ["html"],
      css: ["css"],
      git: ["git", "github"],
      frontend: ["frontend", "front end"],
      backend: ["backend", "back end"],
      web: ["web", "webapp"]
    };

    // ✅ JD SKILLS
    const jdSkills = Object.keys(skillMap).filter(skill =>
      skillMap[skill].some(keyword => jdClean.includes(keyword))
    );

    // ✅ MATCHED
    const matched = jdSkills.filter(skill =>
      skillMap[skill].some(keyword => resumeClean.includes(keyword))
    );

    // ❌ MISSING
    const missing = jdSkills.filter(skill =>
      !skillMap[skill].some(keyword => resumeClean.includes(keyword))
    );

    // 🎯 WEIGHTED SCORING
    const weights = {
      react: 3,
      javascript: 3,
      node: 2,
      sql: 2,
      rest: 2,
      mongodb: 2,
      api: 1,
      html: 1,
      css: 1,
      git: 1
    };

    let totalWeight = 0;
    let matchedWeight = 0;

    jdSkills.forEach(skill => {
      const weight = weights[skill] || 1;
      totalWeight += weight;

      if (matched.includes(skill)) {
        matchedWeight += weight;
      }
    });

    const score =
      totalWeight === 0
        ? 50
        : Math.round((matchedWeight / totalWeight) * 100);

    // 💡 SMART SUGGESTIONS
    const suggestions = [];

    if (missing.includes("react")) {
      suggestions.push("Add React projects using hooks and components");
    }

    if (missing.includes("sql")) {
      suggestions.push("Mention database usage like MySQL/PostgreSQL");
    }

    if (missing.includes("node")) {
      suggestions.push("Add backend experience using Node.js and Express");
    }

    if (!/\d+/.test(resumeText)) {
      suggestions.push("Add measurable achievements (e.g., improved performance by 30%)");
    }

    if (!resumeClean.includes("project")) {
      suggestions.push("Add 1–2 strong projects with descriptions");
    }

    res.json({
      score,
      matchedSkills: matched,
      missingSkills: missing,
      suggestions
    });

  } catch (err) {
    console.error("Controller error:", err);
    res.status(500).json({ error: "Server error" });
  }
};