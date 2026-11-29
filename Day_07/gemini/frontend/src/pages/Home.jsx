import "./Home.css";

import "./Home.css";

export default function Home() {
    return (
        <div className="home">

            {/* HERO SECTION */}
            <section className="hero">

                <div className="hero-content">
                    <span className="hero-tag">Introducing Next-Gen AI</span>

                    <h1>
                        Intelligence.
                        <span> Reimagined.</span>
                    </h1>

                    <p>
                        Experience the future of artificial intelligence.
                        Create, explore and innovate with your personal AI assistant.
                    </p>

                    <div className="hero-buttons">
                        <a href="/MyAI" className="primary-btn">Get Started →</a>
                        <a href="#features" className="secondary-btn">Explore More</a>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="ai-glow"></div>

                    <div className="ai-card">
                        <div className="ai-icon">✦</div>
                        <h2>Your AI Assistant</h2>
                        <p>Ask anything. Create everything.</p>

                        <div className="ai-input">
                            <span>Ask me anything...</span>
                            <span>↑</span>
                        </div>
                    </div>
                </div>

            </section>

            {/* FEATURES SECTION */}
            <section className="features" id="features">

                <div className="section-heading">
                    <span>POWERFUL FEATURES</span>
                    <h2>Everything you need.<br />One intelligent platform.</h2>
                    <p>Discover a smarter way to work, learn and create.</p>
                </div>

                <div className="feature-grid">

                    <div className="feature-card">
                        <div className="feature-icon">✦</div>
                        <h3>Smart AI Chat</h3>
                        <p>Get intelligent answers and solve your questions instantly.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">⚡</div>
                        <h3>Fast Responses</h3>
                        <p>Experience quick and efficient AI-powered conversations.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">◈</div>
                        <h3>Easy to Use</h3>
                        <p>A clean and simple interface designed for everyone.</p>
                    </div>

                </div>
            </section>

            {/* CTA SECTION */}
            <section className="cta">
                <h2>Ready to explore<br />the power of AI?</h2>
                <p>Your next big idea starts with a simple question.</p>
                <a href="/MyAI" className="cta-btn">Start Exploring →</a>
            </section>

            {/* FOOTER */}
            <footer className="footer">
                <span>© 2026 MyAI. All rights reserved.</span>
                <span>Designed for the future of intelligence.</span>
            </footer>

        </div>
    );
}