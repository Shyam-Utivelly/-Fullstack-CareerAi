import { Link } from "react-router-dom";
import {
  FileText,
  MessageCircle,
  GraduationCap,
  BriefcaseBusiness
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const features = [
  {
    title: "Resume Analyzer",
    description: "Analyze your resume with AI.",
    path: "/resume",
    icon: FileText
  },
  {
    title: "Interview Preparation",
    description: "Generate job-specific questions.",
    path: "/interview",
    icon: BriefcaseBusiness
  },
  {
    title: "Career Roadmap",
    description: "Create a personalized learning plan.",
    path: "/roadmap",
    icon: GraduationCap
  },
  {
    title: "AI Career Chat",
    description: "Get career-related guidance.",
    path: "/chat",
    icon: MessageCircle
  }
];

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <main className="dashboard">
      <header>
        <h1>CareerMate AI</h1>
        <div>
          Welcome, {user?.name}
          <button onClick={logout}>Logout</button>
        </div>
      </header>

      <section className="welcome">
        <h2>Your Career Journey Starts Here</h2>
        <p>Use AI to prepare for your dream job.</p>
      </section>

      <section className="feature-grid">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <Link
              to={feature.path}
              className="feature-card"
              key={feature.title}
            >
              <Icon size={30} />
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span>Explore →</span>
            </Link>
          );
        })}
      </section>

      <Link to="/history">View Your AI History</Link>
    </main>
  );
}