import React, { useState, useEffect } from "react";

export default function Message() {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const response = await fetch("http://localhost:8080/api/products/1");
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                console.log(data);
                const parsedMessages = Array.isArray(data)
                    ? data
                    : data
                        ? [data]
                        : [];
                setMessages(parsedMessages);
                setError(null);
            } catch (err) {
                setError(err.message);
                setMessages([]);
            } finally {
                setLoading(false);
            }
        };

        fetchMessages();
    }, []);

    if (loading) {
        return <div className="message-container">Loading messages...</div>;
    }

    if (error) {
        return (
            <div className="message-container error">
                <p>Failed to fetch messages: {error}</p>
            </div>
        );
    }

    return (
        <div className="message-container">
            {messages.length === 0 ? (
                <div>
                    <p>No messages available.</p>
                </div>
            ) : (
                <div className="messages-list">
                    {messages.map((msg, index) => (
                        <div key={index} className="message-item">
                            {typeof msg === "object" && msg !== null ? (
                                <div>
                                    {Object.entries(msg).map(([key, value]) => (
                                        <p key={key}>
                                            <strong>{key}:</strong> {String(value)}
                                        </p>
                                    ))}
                                </div>
                            ) : (
                                <p>{msg}</p>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
