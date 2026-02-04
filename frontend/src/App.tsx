import { useState } from "react";
import "./index.css";

/* Dummy key – replace later */
const GEMINI_API_KEY = "AIzaSyBH0azESoaCS2n4n6R5f3ZEUU9uT4XVBnA";

type Risk = "Low" | "Medium" | "High";

export default function App() {
    const [risk, setRisk] = useState<Risk | null>(null);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [chat, setChat] = useState<string[]>([]);
    const [input, setInput] = useState("");

    const logic: Record<Risk, string> = {
        Low:
            "Mild symptoms and no significant risk factors cause the decision tree to terminate early.",
        Medium:
            "Moderate symptoms or one risk factor activate an intermediate decision node.",
        High:
            "Multiple critical indicators exceed predefined thresholds, triggering a high-risk classification.",
    };

    const ethics: Record<Risk, string> = {
        Low: "Avoids unnecessary intervention, respecting patient autonomy.",
        Medium:
            "Balances caution with transparency and non-maleficence.",
        High:
            "Fulfills moral duty to warn and prevent serious harm.",
    };

    async function sendMessage() {
        if (!input.trim()) return;

        const userMessage = input;
        setChat((c) => [...c, `You: ${userMessage}`]);
        setInput("");

        try {
            const response = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        contents: [
                            {
                                role: "user",
                                parts: [
                                    {
                                        text: `
You are an explainable AI assistant for a healthcare decision system.

Context:
- The system uses a decision tree to classify patient risk (Low, Medium, High)
- The goal is transparency and ethical justification
- Use Rights-Based Ethics and Deontological Ethics
- Explain decisions clearly and concisely

User question:
${userMessage}
                  `,
                                    },
                                ],
                            },
                        ],
                    }),
                }
            );

            const data = await response.json();

            const aiText =
                data?.candidates?.[0]?.content?.parts?.[0]?.text ??
                "AI: Unable to generate a response.";

            setChat((c) => [...c, `AI: ${aiText}`]);
        } catch (error) {
            setChat((c) => [
                ...c,
                "AI: Error contacting Gemini API. Check console.",
            ]);
            console.error(error);
        }
    }


    return (
        <div className="app">
            {/* SIDEBAR */}
            <nav className={`sidebar ${sidebarOpen ? "" : "closed"}`}>
                <button
                    className="toggle-btn"
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                >
                    {sidebarOpen ? "⟨⟨" : "⟩⟩"}
                </button>

                {sidebarOpen && (
                    <>
                        <h2>Team Translucent</h2>
                        <a href="#overview">Overview</a>
                        <a href="#flowchart">Flowchart</a>
                        <a href="#tree">Decision Tree</a>
                        <a href="#demo">Interactive Demo</a>
                        <a href="#chat">AI Assistant</a>
                    </>
                )}
            </nav>

            {/* MAIN */}
            <main className={`main ${sidebarOpen ? "" : "sidebar-closed"}`}>
                <section id="overview" className="section">
                    <h1>Explainable AI for Ethical Decision-Making</h1>
                    <p>
                        This project demonstrates how AI systems can provide transparent,
                        interpretable, and ethically justified decisions in healthcare.
                    </p>
                </section>

                <section className="section">
                    <h2>Explainable Artificial Intelligence (XAI)</h2>
                    <p>
                        Explainable Artificial Intelligence (XAI) refers to AI systems that are
                        designed to make their decision-making processes transparent,
                        interpretable, and understandable to humans.
                    </p>
                    <p>
                        Unlike black-box models, XAI systems allow users to inspect how inputs are
                        transformed into outputs, enabling trust, accountability, and meaningful
                        oversight—especially in high-stakes domains such as healthcare.
                    </p>
                </section>

                <section className="section">
                    <h2>Moral Theories Underpinning the System</h2>

                    <p>
                        <strong>Rights-Based Ethics:</strong> Individuals have a moral right to
                        understand automated decisions that directly affect their health, safety,
                        and well-being. This system ensures that explanations are provided as a
                        fundamental right, not an optional feature.
                    </p>

                    <p>
                        <strong>Deontological Ethics:</strong> From a duty-based perspective,
                        transparency is an ethical obligation. The system is designed to explain
                        every outcome because it is morally required to do so, regardless of
                        efficiency gains.
                    </p>
                </section>

                <section className="section">
                    <h2>Project Objectives</h2>
                    <ul>
                        <li>Design an AI decision system that is inherently explainable</li>
                        <li>Demonstrate ethical accountability using moral theories</li>
                        <li>Enable users to understand, question, and challenge decisions</li>
                        <li>Bridge the gap between ethical theory and practical system design</li>
                    </ul>
                </section>

                <section id="flowchart" className="section">
                    <h2>System Workflow Flowchart</h2>
                    <img src="/flowchart.png" className="diagram" />
                </section>

                <section id="tree" className="section">
                    <h2>Decision Tree Model</h2>
                    <img src="/decision-tree.png" className="diagram" />
                </section>

                <section className="section">
                    <h2>Why Healthcare Decisions?</h2>
                    <p>
                        Healthcare decisions directly impact human lives and therefore demand a
                        higher standard of ethical responsibility. Errors, bias, or unexplained
                        outcomes can lead to loss of trust, delayed treatment, or serious harm.
                    </p>
                    <p>
                        By demonstrating explainability in a healthcare context, this project
                        highlights how ethical AI principles can be operationalized in real-world,
                        high-stakes environments.
                    </p>
                </section>


                <section id="demo" className="section">
                    <h2>Interactive Decision Demonstration</h2>

                    <p>
                        This interactive demonstration simulates how an explainable AI system
                        evaluates patient data and arrives at a risk classification. Unlike
                        black-box models, every outcome shown here is accompanied by a clear
                        logical and ethical explanation.
                    </p>

                    <h3>Scenario Context</h3>
                    <p>
                        Consider a healthcare triage system that must assess a patient’s condition
                        based on reported symptoms and known risk factors. The goal is not only to
                        classify risk, but to justify that classification in a transparent and
                        ethically responsible manner.
                    </p>

                    <h3>Select a Risk Scenario</h3>
                    <div className="controls">
                        <button onClick={() => setRisk("Low")}>Low Risk</button>
                        <button onClick={() => setRisk("Medium")}>Medium Risk</button>
                        <button onClick={() => setRisk("High")}>High Risk</button>
                    </div>

                    {!risk && (
                        <p style={{ marginTop: "1rem", color: "#6b7280" }}>
                            Select a scenario to observe how the decision logic and ethical reasoning
                            evolve.
                        </p>
                    )}

                    {risk && (
                        <div className="explanation">
                            <h4>Decision Outcome: {risk} Risk</h4>

                            <p>
                                <strong>Decision Path Explanation:</strong><br />
                                {logic[risk]}
                            </p>

                            <p>
                                <strong>Ethical Justification:</strong><br />
                                {ethics[risk]}
                            </p>

                            <p>
                                <strong>Ethical Theory Applied:</strong><br />
                                {risk === "Low" &&
                                    "Rights-Based Ethics – The system avoids unnecessary intervention, respecting the patient’s right to autonomy."}
                                {risk === "Medium" &&
                                    "Deontological Ethics – The system fulfills its duty to warn while maintaining proportionality."}
                                {risk === "High" &&
                                    "Deontological and Rights-Based Ethics – The system has a moral obligation to explain and act due to foreseeable harm."}
                            </p>

                            <p>
                                <strong>Real-World Implication:</strong><br />
                                {risk === "Low" &&
                                    "The patient can be reassured without excessive medical intervention."}
                                {risk === "Medium" &&
                                    "The patient is advised to seek monitoring or further consultation."}
                                {risk === "High" &&
                                    "Immediate medical attention is recommended, with full explanation provided."}
                            </p>
                        </div>
                    )}

                    <p style={{ marginTop: "1.5rem" }}>
                        This demonstration highlights how ethical principles can be embedded
                        directly into AI system design, ensuring that automated decisions remain
                        transparent, contestable, and aligned with human values.
                    </p>
                </section>

            </main>
        </div>
    );
}
