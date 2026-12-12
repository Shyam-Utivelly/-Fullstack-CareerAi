import { useState } from "react";
import api from "../services/api";

export default function CareerRoadmap() {
  const [targetRole, setTargetRole] = useState("AI Data Analyst");
  const [currentSkills, setCurrentSkills] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateRoadmap = async () => {
    try {
      setLoading(true);
      setError("");

      const { data } = await api.post("/ai/roadmap", {
        targetRole,
        currentSkills,
        level
      });

      setRoadmap(data);

    } catch (err) {
      setError(err.response?.data?.message || "Roadmap failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="feature-page">
      <h1>AI Career Roadmap</h1>

      <input
        value={targetRole}
        onChange={(e) => setTargetRole(e.target.value)}
        placeholder="Target Career"
      />

      <input
        value={currentSkills}
        onChange={(e) => setCurrentSkills(e.target.value)}
        placeholder="Your current skills"
      />

      <select
        value={level}
        onChange={(e) => setLevel(e.target.value)}
      >
        <option>Beginner</option>
        <option>Intermediate</option>
        <option>Advanced</option>
      </select>

      <button onClick={generateRoadmap} disabled={loading}>
        {loading ? "Creating..." : "Generate My Roadmap"}
      </button>

      {error && <p className="error">{error}</p>}

      {roadmap && (
        <div>
          <h2>{roadmap.role}</h2>
          <p>Duration: {roadmap.duration}</p>

          {roadmap.phases?.map((phase, index) => (
            <article className="question-card" key={index}>
              <h3>Phase {index + 1}: {phase.title}</h3>
              <p>{phase.duration}</p>

              <h4>Topics to learn</h4>
              <ul>
                {phase.topics?.map((topic, i) => (
                  <li key={i}>{topic}</li>
                ))}
              </ul>

              <h4>Projects</h4>
              <ul>
                {phase.projects?.map((project, i) => (
                  <li key={i}>{project}</li>
                ))}
              </ul>

              <h4>Learning Resources</h4>
              <ul>
                {phase.resources?.map((resource, i) => (
                  <li key={i}>{resource}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}