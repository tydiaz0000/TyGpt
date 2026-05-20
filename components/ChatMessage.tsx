export default function ChatMessage({message, isUser}: {message: string, isUser: boolean}) {
    return (
        <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
            <div className={`p-2.5 border shadow-2xs text-gray-800 rounded-2xl w-fit ${isUser ? "bg-red-100" : "bg-blue-300"}`}>
                {message}
            </div>
        </div>
    )
}