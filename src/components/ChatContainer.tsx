import { useState, useRef, useEffect } from "react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import StudyOverview from "./StudyOverview";
import { AnalysisData } from "../utils/parser";
import { studyData } from "@/data/study";

interface Message {
    id: string;
    content: string;
    role: "user" | "assistant";
    imageUrl?: string;
    imageAlt?: string;
}

interface BotResponse {
    text: string;
    imageUrl?: string;
    imageAlt?: string;
}

import { chatbotBrain } from "../utils/chatbotBrain";


const ChatContainer = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const [analysisData] = useState<AnalysisData>(studyData);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = async (content: string) => {
        const userMessage: Message = {
            id: Date.now().toString(),
            content,
            role: "user",
        };

        setMessages((prev) => [...prev, userMessage]);
        setIsTyping(true);

        // Simulate AI response delay
        setTimeout(() => {
            const response = chatbotBrain.getResponse(content, analysisData);
            const aiResponse: Message = {
                id: (Date.now() + 1).toString(),
                content: response.text,
                role: "assistant",
                imageUrl: response.imageUrl,
                imageAlt: response.imageAlt
            };
            setIsTyping(false);
            setMessages((prev) => [...prev, aiResponse]);
        }, 1000);
    };

    return (
        <div className="flex h-full flex-col">
            <div className="custom-scrollbar flex-1 overflow-y-auto px-6">
                {messages.length === 0 ? (
                    <StudyOverview onAsk={handleSend} />
                ) : (
                    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 py-8">
                        {messages.map((message) => (
                            <ChatMessage
                                key={message.id}
                                content={message.content}
                                role={message.role}
                                imageUrl={message.imageUrl}
                                imageAlt={message.imageAlt}
                            />
                        ))}
                        {isTyping && <ChatMessage content="" role="assistant" isTyping />}
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="flex-none px-6 pb-6 pt-2">
                <div className="mx-auto w-full max-w-2xl">
                    <ChatInput onSend={handleSend} disabled={isTyping} />
                </div>
            </div>
        </div>
    );
};

export default ChatContainer;
