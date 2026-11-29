import React, { useState } from "react";
import "./MyAI.css";

export default function MyAI() {

    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([]);

    const suggestions = [
        {
            icon: "✦",
            title: "Write something",
            description: "Create an email, story or blog"
        },
        {
            icon: "⌘",
            title: "Learn something",
            description: "Understand any complex topic"
        },
        {
            icon: "⚡",
            title: "Write code",
            description: "Generate and explain code"
        },
        {
            icon: "◈",
            title: "Get ideas",
            description: "Explore creative possibilities"
        }
    ];

    function handleSend(text = input) {

        if (!text.trim()) return;

        const userMessage = {
            role: "user",
            text: text
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput("");

        // Demo response (frontend only)
        setTimeout(() => {
            const aiMessage = {
                role: "ai",
                text: "Thanks for your question! I am your AI assistant. Backend integration will allow me to generate intelligent responses."
            };

            setMessages((prev) => [...prev, aiMessage]);

        }, 700);
    }

    function handleNewChat() {
        setMessages([]);
        setInput("");
    }

    return (

        <div className="myai-container">

            {/* SIDEBAR */}

            <aside className="ai-sidebar">

                <div className="sidebar-top">

                    <div className="sidebar-logo">
                        <span>✦</span>
                        <h2>MyAI</h2>
                    </div>

                    <button
                        className="new-chat-btn"
                        onClick={handleNewChat}
                    >
                        + New Chat
                    </button>

                </div>

                <div className="chat-history">

                    <p className="history-label">RECENT CHATS</p>

                    {messages.length > 0 ? (
                        <div className="history-item">
                            {messages.find((msg) => msg.role === "user")?.text}
                        </div>
                    ) : (
                        <p className="empty-history">No conversations yet</p>
                    )}

                </div>

                <div className="sidebar-bottom">
                    <div className="profile-avatar">J</div>

                    <div>
                        <h4>My Account</h4>
                        <p>Free Plan</p>
                    </div>
                </div>

            </aside>


            {/* MAIN CHAT AREA */}

            <main className="ai-main">

                <header className="ai-header">

                    <div>
                        <h3>AI Assistant</h3>
                        <span>
                            <span className="online-dot"></span>
                            Ready to help
                        </span>
                    </div>

                    <button
                        className="clear-btn"
                        onClick={handleNewChat}
                    >
                        Clear Chat
                    </button>

                </header>


                {/* CHAT CONTENT */}

                <div className="chat-content">

                    {messages.length === 0 ? (

                        <div className="welcome-screen">

                            <div className="welcome-icon">✦</div>

                            <h1>
                                How can I help
                                <span> you today?</span>
                            </h1>

                            <p>
                                Ask me anything. Let's explore ideas,
                                solve problems and create something amazing.
                            </p>

                            <div className="suggestion-grid">

                                {suggestions.map((item, index) => (

                                    <button
                                        className="suggestion-card"
                                        key={index}
                                        onClick={() => handleSend(item.title)}
                                    >

                                        <span className="suggestion-icon">
                                            {item.icon}
                                        </span>

                                        <h4>{item.title}</h4>

                                        <p>{item.description}</p>

                                    </button>

                                ))}

                            </div>

                        </div>

                    ) : (

                        <div className="messages-container">

                            {messages.map((message, index) => (

                                <div
                                    className={`message-row ${message.role}`}
                                    key={index}
                                >

                                    <div className="message-avatar">
                                        {message.role === "user" ? "J" : "✦"}
                                    </div>

                                    <div className="message-bubble">
                                        <p>{message.text}</p>
                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </div>


                {/* INPUT AREA */}

                <div className="chat-input-wrapper">

                    <div className="chat-input-box">

                        <input
                            type="text"
                            placeholder="Message your AI assistant..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") handleSend();
                            }}
                        />

                        <button
                            className="send-btn"
                            onClick={() => handleSend()}
                            disabled={!input.trim()}
                        >
                            ↑
                        </button>

                    </div>

                    <p className="input-disclaimer">
                        MyAI can make mistakes. Verify important information.
                    </p>

                </div>

            </main>

        </div>
    );
}