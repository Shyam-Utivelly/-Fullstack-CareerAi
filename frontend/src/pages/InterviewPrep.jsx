import { useState } from "react";
import api from "../services/api";

export default function InterviewPrep() {
  const [role, setRole] = useState("React Developer");
  const [experience, setExperience] = useState("Fresher");
  const [topic, setTopic] = useState("React JS");
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateQuestions = async () => {
    try {
      setLoading(true);
      setError("");

      const { data } = await api.post("/ai/interview", {
        role,
        experience,
        topic
      });

      setQuestions(data.questions || []);

    } catch (err) {
      setError(err.response?.data?.message || "Generation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="feature-page">
      <h1>AI Interview Preparation</h1>

      <input
        value={role}
        onChange={(e) => setRole(e.target.value)}
        placeholder="Job Role"
      />

      <select
        value={experience}
        onChange={(e) => setExperience(e.target.value)}
      >
        <option>Fresher</option>
        <option>1 Year</option>
        <option>2 Years</option>
        <option>3+ Years</option>
      </select>

      <input
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="Interview Topic"
      />

      <button onClick={generateQuestions} disabled={loading}>
        {loading ? "Generating..." : "Generate Questions"}
      </button>

      {error && <p className="error">{error}</p>}

      {questions.map((item, index) => (
        <article className="question-card" key={index}>
          <h3>{index + 1}. {item.question}</h3>
          <p><strong>Difficulty:</strong> {item.difficulty}</p>
          <details>
            <summary>View Answer</summary>
            <p>{item.answer}</p>
          </details>
        </article>
      ))}
    </div>
  );
}