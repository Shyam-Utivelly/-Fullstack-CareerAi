import { useState } from "react";
import api from "../services/api";

export default function ResumeAnalyzer() {
  const [resumeText, setResumeText] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyzeResume = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setAnalysis(null);

      const { data } = await api.post(
        "/ai/resume/analyze",
        { resumeText, targetRole }
      );

      setAnalysis(data.analysis);

    } catch (err) {
      setError(
        err.response?.data?.message || "Analysis failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="feature-page">
      <h1>AI Resume Analyzer</h1>
      <p>Discover how to improve your resume.</p>

      <form onSubmit={analyzeResume}>
        <input
          placeholder="Target job role"
          value={targetRole}
          onChange={(e) => setTargetRole(e.target.value)}
          required
        />

        <textarea
          placeholder="Paste your complete resume text here..."
          rows="12"
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)}
          required
        />

        <button disabled={loading}>
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {analysis && (
        <div className="analysis-result">
          <h2>Resume Analysis</h2>

          <h1>{analysis.score}/100</h1>

          <p>{analysis.summary}</p>

          <h3>Strengths</h3>
          <ul>
            {analysis.strengths?.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <h3>Weaknesses</h3>
          <ul>
            {analysis.weaknesses?.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <h3>Missing Skills</h3>
          <ul>
            {analysis.missingSkills?.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <h3>Improvement Suggestions</h3>
          <ul>
            {analysis.suggestions?.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <h3>Improved Professional Summary</h3>
          <p>{analysis.improvedSummary}</p>
        </div>
      )}
    </div>
  );
}