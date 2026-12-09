
import { useState } from "react";
import axios from "axios";

function Chatbot() {
    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);  
    const [loading, setLoading] = useState(false);

    const handleSend = async (e) => {
        e.preventDefault();

        if (!question.trim()) {
            return;
        }

        const userQuestion = question.trim();

        setMessages((prev) => [
            ...prev,
            { sender: "user", text: userQuestion }
        ]);

        setQuestion("");
        setLoading(true);

        try {
            const response = await axios.post(
                "http://localhost:5000/api/ai/ask",
                { question: userQuestion },
                { withCredentials: true }
            );

            setMessages((prev) => [
                ...prev,
                {
                    sender: "bot",
                    text: response.data.answer
                }
            ]);
        } catch (error) {
            setMessages((prev) => [
                ...prev,
                {
                    sender: "bot",
                    text: error.response?.data?.message ||
                        "Unable to connect to AI. Please try again."
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto mt-8 p-5 bg-white shadow-lg rounded-xl">

            <h2 className="text-2xl font-bold text-center text-blue-800 mb-4">
                Student AI Assistant
            </h2>

            <div className="h-80 overflow-y-auto border rounded-lg p-4 mb-4 bg-gray-50">

                {messages.length === 0 && (
                    <p className="text-center text-gray-500 mt-20">
                        Hello! Ask me anything about the Student management Portal.
                    </p>
                )}

                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`mb-3 flex ${
                            msg.sender === "user"
                                ? "justify-end"
                                : "justify-start"
                        }`}
                    >
                        <div
                            className={`p-3 rounded-lg max-w-[80%] ${
                                msg.sender === "user"
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-200 text-gray-800"
                            }`}
                        >
                            {msg.text}
                        </div>
                    </div>
                ))}

                {loading && (
                    <p className="text-sm text-gray-500">
                        AI is typing...
                    </p>
                )}

            </div>

            <form onSubmit={handleSend} className="flex gap-2">

                <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ask your question..."
                    className="flex-1 border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={loading}
                />

                <button
                    type="submit"
                    disabled={loading || !question.trim()}
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
                >
                    Send
                </button>

            </form>

        </div>
    );
}

export default Chatbot;
