import React, { useState, useRef } from "react";
import { uploadResume } from "../api";
 
// ─── Score color helper ───
function getScoreColor(score) {
  if (score >= 75) return { stroke: "#10b981", text: "#10b981", label: "Excellent Match", bg: "rgba(16,185,129,0.1)" };
  if (score >= 50) return { stroke: "#f59e0b", text: "#f59e0b", label: "Good Match",     bg: "rgba(245,158,11,0.1)" };
  return               { stroke: "#ef4444", text: "#ef4444", label: "Needs Work",      bg: "rgba(239,68,68,0.1)" };
}
 
// ─── Circular Progress Ring ───
function ScoreRing({ score }) {
  const r = 56;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const col = getScoreColor(score);
 
  return (
    <div className="score-ring-wrap">
      <svg className="score-ring-svg" width="140" height="140" viewBox="0 0 140 140">
        <circle className="score-ring-bg" cx="70" cy="70" r={r} />
        <circle
          className="score-ring-fill"
          cx="70" cy="70" r={r}
          stroke={col.stroke}
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="score-num-wrap">
        <span className="score-num" style={{ color: col.text }}>{score}</span>
        <span className="score-pct">/ 100</span>
      </div>
    </div>
  );
}
 
// ─── Floating Particles ───
function Particles() {
  const items = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    dur: `${8 + Math.random() * 12}s`,
    delay: `${Math.random() * 10}s`,
    size: `${1 + Math.random() * 2}px`,
  }));
  return (
    <div className="particles">
      {items.map(p => (
        <div key={p.id} className="particle" style={{
          left: p.left,
          "--dur": p.dur,
          animationDelay: p.delay,
          width: p.size,
          height: p.size,
        }} />
      ))}
    </div>
  );
}
 
// ─── Main Page ───
export default function Home() {
  const [jobDesc, setJobDesc] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const analyzerRef = useRef(null);
 
  const handleFile = (e) => {
    const f = e.target.files[0];
    if (f) setFile(f);
  };
 
  const handleAnalyze = async () => {
    if (!file) { setError("Please upload your resume PDF first."); return; }
    setError("");
    setLoading(true);
    setResult(null);
 
    const formData = new FormData();
    formData.append("resume", file);
    formData.append("jobDescription", jobDesc);
 
    try {
      const data = await uploadResume(formData);
      if (data) {
        setResult(data);
        setTimeout(() => {
          analyzerRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 100);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Server error. Make sure your backend is running.");
    } finally {
      setLoading(false);
    }
  };
 
  const scoreCol = result ? getScoreColor(result.score) : null;
 
  return (
    <>
      {/* ─── NAVBAR ─── */}
      <nav className="navbar">
        <div className="nav-logo">resume<span>AI</span></div>
        <div className="nav-badge">✦ AI Powered</div>
      </nav>
 
      {/* ─── HERO ─── */}
      <section className="hero">
        <div className="hero-bg">
          <Particles />
          <div className="hero-glow-1" />
          <div className="hero-glow-2" />
          <div className="hero-grid" />
        </div>
 
        <div className="hero-content">
          <div className="hero-tag">AI-Powered Resume Analysis</div>
 
          <h1 className="hero-title">
            <span className="line-1">Land Your Dream</span>
            <span className="line-2">Job Faster</span>
          </h1>
 
          <p className="hero-subtitle">
            Upload your resume, paste a job description, and get instant AI feedback on keyword gaps, score, and actionable improvements.
          </p>
 
          <button className="hero-cta" onClick={() => analyzerRef.current?.scrollIntoView({ behavior: "smooth" })}>
            Analyze My Resume
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
 
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-num">98%</div>
              <div className="stat-label">Accuracy Rate</div>
            </div>
            <div className="stat">
              <div className="stat-num">10s</div>
              <div className="stat-label">Analysis Time</div>
            </div>
            <div className="stat">
              <div className="stat-num">Free</div>
              <div className="stat-label">Always</div>
            </div>
          </div>
        </div>
      </section>
 
      {/* ─── HOW IT WORKS ─── */}
      <section style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div className="section-label">Process</div>
        <h2 className="section-title">How It Works</h2>
        <div className="divider" />
        <p className="section-sub">Three simple steps to a stronger resume and better job matches.</p>
 
        <div className="steps">
          {[
            { n: "01", icon: "📄", title: "Upload Resume", desc: "Upload your resume as a PDF. Our parser extracts all text, skills, and experience automatically." },
            { n: "02", icon: "🎯", title: "Paste Job Description", desc: "Copy the job description you're targeting. The more detailed, the better the analysis." },
            { n: "03", icon: "⚡", title: "Get Instant Results", desc: "Receive a match score, missing skills, and tailored suggestions to improve your chances." },
          ].map((s, i) => (
            <div className="step-card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="step-num">{s.n}</div>
              <div className="step-icon">{s.icon}</div>
              <div className="step-title">{s.title}</div>
              <p className="step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
 
      {/* ─── ANALYZER ─── */}
      <section className="analyzer-section" ref={analyzerRef} id="analyzer">
        <div className="analyzer-inner">
          <div className="analyzer-header">
            <div className="section-label">Tool</div>
            <h2 className="section-title">Analyze Your Resume</h2>
            <div className="divider" style={{ margin: "20px auto" }} />
            <p className="section-sub" style={{ margin: "0 auto" }}>Paste a job description and upload your resume to get your match score.</p>
          </div>
 
          <div className="analyzer-card">
            <div className="form-row">
              {/* Job Description */}
              <div className="form-group">
                <label className="form-label">Job Description</label>
                <textarea
                  className="form-textarea"
                  placeholder="Paste the job description here..."
                  value={jobDesc}
                  onChange={e => setJobDesc(e.target.value)}
                />
              </div>
 
              {/* Resume Upload */}
              <div className="form-group">
                <label className="form-label">Your Resume (PDF)</label>
                <div className={`upload-zone ${file ? "active" : ""}`}>
                  <div className="upload-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
                    </svg>
                  </div>
                  <div className="upload-text">
                    <strong>Click to upload PDF</strong>
                    or drag and drop
                  </div>
                  <input
                    type="file"
                    accept=".pdf"
                    className="upload-file-input"
                    onChange={handleFile}
                  />
                </div>
 
                {file && (
                  <div className="file-selected">
                    <div className="file-icon">📄</div>
                    <div>
                      <div className="file-name">{file.name}</div>
                      <div className="file-size">{(file.size / 1024).toFixed(1)} KB</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
 
            {error && (
              <div style={{ color: "#fca5a5", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", padding: "12px 16px", borderRadius: 10, fontSize: 14, marginBottom: 16 }}>
                {error}
              </div>
            )}
 
            <button className="analyze-btn" onClick={handleAnalyze} disabled={loading}>
              {loading ? (
                <><div className="btn-spinner" /> Analyzing...</>
              ) : (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                  </svg>
                  Analyze Resume
                </>
              )}
            </button>
          </div>
 
          {/* ─── RESULTS ─── */}
          {result && (
            <div className="results">
              <div className="results-grid">
 
                {/* Score Card */}
                <div className="score-card" style={{ borderColor: scoreCol.bg }}>
                  <ScoreRing score={result.score} />
                  <div className="score-label" style={{ color: scoreCol.text }}>{scoreCol.label}</div>
                  <div className="score-sublabel">Resume match score</div>
                </div>
 
                {/* Details */}
                <div className="results-details">
 
                  {/* Missing Skills */}
                  <div className="result-block">
                    <div className="result-block-header">
                      <div className="result-block-icon" style={{ background: "rgba(239,68,68,0.1)" }}>❌</div>
                      <div className="result-block-title">Missing Skills</div>
                    </div>
                    {result.missingSkills?.length > 0 ? (
                      <div className="skill-tags">
                        {result.missingSkills.map((s, i) => (
                          <span key={i} className="skill-tag" style={{ animationDelay: `${i * 0.05}s` }}>{s}</span>
                        ))}
                      </div>
                    ) : (
                      <div className="no-issues">
                        <span>✅</span> All key skills found in your resume!
                      </div>
                    )}
                  </div>
 
                  {/* Suggestions */}
                  <div className="result-block">
                    <div className="result-block-header">
                      <div className="result-block-icon" style={{ background: "rgba(59,130,246,0.1)" }}>💡</div>
                      <div className="result-block-title">Suggestions</div>
                    </div>
                    {result.suggestions?.length > 0 ? (
                      <ul className="suggestion-list">
                        {result.suggestions.map((s, i) => (
                          <li key={i} className="suggestion-item" style={{ animationDelay: `${i * 0.08}s` }}>
                            <div className="suggestion-dot" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="no-issues">
                        <span>✅</span> Your resume looks great!
                      </div>
                    )}
                  </div>
 
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
 
      {/* ─── FOOTER ─── */}
      <footer className="footer">
        <div className="footer-logo">resumeAI</div>
        <div style={{ textAlign: "center", lineHeight: 1.8 }}>
          <span>Designed & Built by </span>
          <span style={{ color: "#60a5fa", fontWeight: 500 }}>Gogula Naga Maheswar Reddy</span>
          <span> · 2026 · </span>
          <span style={{ color: "#60a5fa", fontWeight: 500 }}>KL University</span>
          <span> · CSE</span>
        </div>
      </footer>
    </>
  );
}