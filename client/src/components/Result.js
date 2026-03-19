const Result = ({ data }) => {
  if (!data) return null;

  const getColor = (score) => {
    if (score < 50) return "red";
    if (score < 75) return "orange";
    return "green";
  };

  return (
    <div>
      <h2 style={{ color: getColor(data.score) }}>
        Score: {data.score}
      </h2>

      <h3>Missing Skills:</h3>
      <ul>
        {data.missingSkills.map((skill, i) => (
          <li key={i}>{skill}</li>
        ))}
      </ul>

      <h3>Suggestions:</h3>
      <ul>
        {data.suggestions.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
};

export default Result;