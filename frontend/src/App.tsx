import { useState } from "react";
import "./App.css";

type RiskLevel = "Low" | "Medium" | "High";

export default function App() {
    const [risk, setRisk] = useState<RiskLevel | null>(null);

    const explanationMap: Record<RiskLevel, string> = {
        Low: "Indicators remain within safe thresholds. Preventive care is recommended.",
        Medium:
            "Several indicators exceed normal limits. Monitoring and early intervention are advised.",
        High:
            "Multiple critical indicators detected. Immediate medical consultation is required.",
    };

    return (
        <div className="app">
            <header className="header">
                <h1>Explainable AI for Decision Transparency</h1>
                <p>Moral Theories Mini-Hackathon | Team Translucent</p>
            </header>

            <main className="container">
                <section className="card">
                    <h2>Problem Statement</h2>
                    <p>
                        Modern AI systems often operate as black boxes. While efficient, they deny users the
                        fundamental right to understand decisions that directly affect their lives in
                        healthcare, finance, and education.
                    </p>
                </section>

                <section className="card">
                    <h2>Ethical Foundation</h2>
                    <ul>
                        <li>
                            <strong>Rights-Based Ethics:</strong> Users have a right to know how decisions affecting
                            them are made.
                        </li>
                        <li>
                            <strong>Deontology:</strong> Transparency is a moral duty, not an optional feature.
                        </li>
                    </ul>
                </section>

                <section className="card">
                    <h2>Interactive Decision Tree Demo</h2>
                    <p className="muted">
                        Select a risk level to see both the AI decision and its human-readable explanation.
                    </p>

                    <div className="button-row">
                        {(["Low", "Medium", "High"] as RiskLevel[]).map((level) => (
                            <button
                                key={level}
                                className={`risk-btn ${level.toLowerCase()}`}
                                onClick={() => setRisk(level)}
                            >
                                {level} Risk
                            </button>
                        ))}
                    </div>

                    {risk && (
                        <div className="explanation">
                            <h3>AI Decision Explanation</h3>
                            <p>
                                <strong>Predicted Risk Level:</strong> {risk}
                            </p>
                            <p>{explanationMap[risk]}</p>
                        </div>
                    )}
                </section>

                <section className="card">
                    <h2>Why Decision Trees?</h2>
                    <p>
                        Decision trees provide full interpretability and auditability, making them ethically
                        preferable to black-box models in high-stakes, human-impact domains.
                    </p>
                </section>

                <section className="card">
                    <h2>Impact & Beneficiaries</h2>
                    <ul>
                        <li><strong>Patients:</strong> Clarity, trust, and autonomy.</li>
                        <li><strong>Healthcare Providers:</strong> Verifiable AI decisions.</li>
                        <li><strong>Society & Regulators:</strong> Accountable AI systems.</li>
                    </ul>
                </section>
            </main>

            <footer className="footer">© 2026 Team Translucent | Professional Ethics – CSE</footer>
        </div>
    );
}
