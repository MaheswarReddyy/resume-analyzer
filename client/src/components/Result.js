import React from "react";

function Result({ data }) {
  if (!data) return null;

  return (
    <div style={{ marginTop: "20px" }}>
      {/* 🎯 SCORE */}
      <h2
        style={{
          color:
            data.score > 75 ? "green" :
            data.score > 50 ? "orange" :
            "red"
        }}
      >
        Score: {data.score}
      </h2>

      {/* ✅ MATCHED */}
      <h3>Matched Skills:</h3>
      <ul>
        {data.matchedSkills.map((skill, i) => (
          <li key={i} style={{ color: "green" }}>
            ✔ {skill}
          </li>
        ))}
      </ul>

      {/* ❌ MISSING */}
      <h3>Missing Skills:</h3>
      <ul>
        {data.missingSkills.map((skill, i) => (
          <li key={i} style={{ color: "red" }}>
            ✖ {skill}
          </li>
        ))}
      </ul>

      {/* 💡 SUGGESTIONS */}
      <h3>Suggestions:</h3>
      <ul>
        {data.suggestions.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}

export default Result;