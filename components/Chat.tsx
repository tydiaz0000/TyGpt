
import { useState } from "react"
import ChatMessage from "./ChatMessage";
type Message = {
    text: string;
    isUser: boolean;
};
export default function Chat() {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState<Message[]>([]);
    function addMessage(text: string, isUser: boolean) {
        if (text.trim() === "") return;

        setMessages(prev => [
            ...prev,
            {
                text: text,
                isUser: isUser
            }
        ])

        setMessage("");
    }
    function sendMessage() {
        addMessage(message, true);
        addMessage("hi i'm a bot",false);
    }   


    return (
        <div className="p-5 border border-blue-200 rounded-2xl bg-gray-900 shadow-[0_0_10px_2px] shadow-blue-200/50"> 
            <div id="messages" className="mb-5">
                {
                    messages.map((msg, index) => (
                        <ChatMessage
                            key = {index}
                            message = {msg.text}
                            isUser = {msg.isUser}
                        />
                    ))
                }
            </div>
            <div className="sticky bottom-5">
                <div className="flex justify-between gap-x-2.5 items-end ">
                    <textarea 
                        id="textInput"
                        onChange={(e) => setMessage(e.target.value)}
                        value={message}
                        className="bg-gray-100 rounded-2xl text-gray-800 p-2.5"
                    />
                    <button onClick={sendMessage} className="rounded-full h-fit bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4">Send</button>
                </div>
            </div>
        </div>
    )
}