async function analyzeResume(text, jobDesc) {
  // simple logic (mock version)

  let score = 70;
  let missingSkills = [];

  if (jobDesc.toLowerCase().includes("react") && !text.toLowerCase().includes("react")) {
    missingSkills.push("React");
    score -= 10;
  }

  if (jobDesc.toLowerCase().includes("sql") && !text.toLowerCase().includes("sql")) {
    missingSkills.push("SQL");
    score -= 10;
  }

  return {
    score,
    missingSkills,
    suggestions: [
      "Add measurable achievements",
      "Mention technologies clearly"
    ]
  };
}

module.exports = analyzeResume;