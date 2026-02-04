import { useState } from "react";
import "./App.css";

type RiskLevel = "Low" | "Medium" | "High";

export default function App() {
    const [risk, setRisk] = useState<RiskLevel | null>(null);

    const explanationMap: Record<RiskLevel, string> = {
        Low: "Patient indicators remain within safe thresholds. Preventive care and routine monitoring are recommended.",
        Medium:
            "Some indicators exceed normal ranges. Early intervention, lifestyle adjustments, and follow-up checks are advised.",
        High:
            "Multiple critical indicators detected. Immediate medical consultation and diagnostic testing are required.",
    };

    return (
        <div className="app">
            <header className="header">
                <h1>Explainable AI for Decision Transparency</h1>
                <p>Moral Theories Mini-Hackathon | Team Translucent</p>
            </header>

            <main className="container">
                <section className="card">
                    <h2>Introduction</h2>
                    <p>
                        Artificial Intelligence systems are increasingly used in high-stakes domains such as
                        healthcare, finance, and education. While these systems offer efficiency and accuracy,
                        many operate as opaque <em>black boxes</em>, making their decisions difficult for users to
                        understand or challenge.
                    </p>
                    <p>
                        Our project addresses this issue by designing an <strong>Explainable AI (XAI)</strong>
                        system that prioritizes transparency, accountability, and ethical responsibility.
                    </p>
                </section>

                <section className="card">
                    <h2>Problem Statement</h2>
                    <p>
                        Opaque AI decision-making systems deny individuals the fundamental right to understand
                        decisions that directly impact their lives. This lack of transparency reduces trust,
                        prevents meaningful consent, and raises serious ethical and professional concerns.
                    </p>
                </section>

                <section className="card">
                    <h2>Ethical Framework</h2>
                    <p>
                        Our solution is grounded in two core moral theories discussed in professional ethics:
                    </p>
                    <ul>
                        <li>
                            <strong>Rights-Based Ethics:</strong> Every individual has a moral right to know and
                            understand how decisions affecting them are made, especially in healthcare contexts.
                        </li>
                        <li>
                            <strong>Deontological Ethics:</strong> Transparency is a moral duty for developers and
                            organizations, not an optional feature that can be sacrificed for efficiency.
                        </li>
                    </ul>
                </section>

                <section className="card">
                    <h2>Identified Ethical Dilemma</h2>
                    <p>
                        The central dilemma lies in choosing between highly complex black-box models that may
                        offer marginal accuracy improvements and interpretable models that uphold ethical
                        responsibility. Prioritizing accuracy alone can undermine user trust and autonomy.
                    </p>
                </section>

                <section className="card">
                    <h2>Proposed Technical Solution</h2>
                    <p>
                        We propose a <strong>decision-tree-based explainable AI system</strong>. Decision trees
                        offer a transparent structure where every decision path can be traced and explained in
                        human-readable terms.
                    </p>
                    <ol>
                        <li>User data is collected to establish context.</li>
                        <li>Relevant indicators are analyzed.</li>
                        <li>A decision is produced using a decision tree.</li>
                        <li>An explanation module highlights key factors.</li>
                        <li>Actionable recommendations are provided.</li>
                    </ol>
                </section>

                <section className="card">
                    <h2>System Flowchart</h2>
                    <p>
                        The following flowchart illustrates the overall working of our explainable AI system,
                        from data collection to explanation generation.
                    </p>
                    <div className="image-box">
                        <img src="/flowchart.png" alt="System Flowchart" />
                    </div>
                </section>

                <section className="card">
                    <h2>Decision Tree Structure</h2>
                    <p>
                        The decision tree explicitly shows how specific conditions lead to different outcomes.
                        Each branch represents a logical rule that contributes to the final decision.
                    </p>
                    <div className="image-box">
                        <img src="/decision-tree.png" alt="Decision Tree" />
                    </div>
                </section>

                <section className="card">
                    <h2>Interactive Decision Demo</h2>
                    <p className="muted">
                        Select a risk level below to simulate how the explainable decision system produces both
                        an outcome and a justification.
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
                    <h2>Ethical Justification</h2>
                    <p>
                        By providing a transparent decision path, our system empowers users to understand and
                        question AI decisions. This reinforces autonomy, informed consent, and professional
                        accountability.
                    </p>
                </section>

                <section className="card">
                    <h2>Expected Social and Professional Impact</h2>
                    <ul>
                        <li><strong>Patients:</strong> Increased trust and clarity in AI-assisted decisions.</li>
                        <li><strong>Healthcare Providers:</strong> Auditable and explainable tools.</li>
                        <li><strong>Regulators:</strong> Systems aligned with the "right to explanation" principle.</li>
                    </ul>
                </section>

                <section className="card">
                    <h2>Conclusion</h2>
                    <p>
                        This project demonstrates that ethical responsibility and technical effectiveness are
                        not mutually exclusive. Explainable AI systems can be both practical and morally sound
                        when transparency is treated as a foundational requirement.
                    </p>
                </section>
            </main>

            <footer className="footer">© 2026 Team Translucent | Professional Ethics – CSE</footer>
        </div>
    );
}
