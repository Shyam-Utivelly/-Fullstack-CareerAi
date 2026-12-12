import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError("");

      await register(
        form.name,
        form.email,
        form.password
      );

      navigate("/dashboard");

    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="auth-page">
      <form onSubmit={handleSubmit} className="auth-card">
        <h1>Create Account</h1>
        <p>Start your career journey with AI.</p>

        {error && <p className="error">{error}</p>}

        {["name", "email", "password"].map((field) => (
          <input
            key={field}
            type={field === "password" ? "password" : field === "email" ? "email" : "text"}
            placeholder={field[0].toUpperCase() + field.slice(1)}
            value={form[field]}
            onChange={(e) =>
              setForm({
                ...form,
                [field]: e.target.value
              })
            }
            required
          />
        ))}

        <button type="submit">Register</button>

        <p>
          Already registered?
          <Link to="/login"> Login</Link>
        </p>
      </form>
    </div>
  );
}