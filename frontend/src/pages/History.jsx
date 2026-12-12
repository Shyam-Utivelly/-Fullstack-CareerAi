import { useEffect, useState } from "react";
import api from "../services/api";

export default function History() {
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/ai/history")
      .then(({ data }) => setHistory(data))
      .catch(() => setError("Unable to load history"));
  }, []);

  return (
    <div className="feature-page">
      <h1>Your AI Activity History</h1>

      {error && <p>{error}</p>}

      {history.map((item) => (
        <article className="question-card" key={item._id}>
          <h3>{item.type.toUpperCase()}</h3>
          <p>{item.input}</p>
          <small>
            {new Date(item.createdAt).toLocaleString()}
          </small>
        </article>
      ))}
    </div>
  );
}