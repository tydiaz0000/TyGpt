import { useState } from "react";
import CalcButton from "./CalcButton";

export default function Calculator() {
    const [input, setInput] = useState("");
    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);
    const [isAnswering, setIsAnswering] = useState(false);
    function buttonClicked(label: string) {
        switch (label) {
            case "=":
                getAnswer();
                break;
            case "AC":
                setInput("");
                setAnswer("");
                break;
            default:
                setInput((prev: string) => prev + label);
                break;
        }
    }

    async function getAnswer() {
        if (loading || isAnswering) {
            return
        }

        let reply = "Something went wrong.";
        try {
            setLoading(true);

            const response = await fetch("/api/chat",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        message: input
                    }),
                }
            );

            const data = await response.json();
            reply = data.reply ?? "No response";
            
                
        } catch (error) {
            console.error(error);
            reply = "Failed to generate response.";
        }
        typeWriter(reply);
        setLoading(false);
    }

    function typeWriter(text: string) {
        setIsAnswering(true);
        let index = 0;
        let output = "";
        const speed = Math.floor(Math.random() * 40) + 10;
        const interval = setInterval(() => {
            output += text[index];
            setAnswer(output);
            console.log(output);

            index++;

            if (index >= text.length) {
            clearInterval(interval);
            setIsAnswering(false);

            }
        }, speed);


    }
    return(
        <div className="max-h-full h-screen flex items-center">
            <div className="bg-blue-950/30 p-8 rounded-4xl shadow-[-2px_2px_10px_1px] shadow-gray-500/50 border border-blue-50/10">
                <div className="max-h-80 flex flex-col gap-2.5 mb-2.5">
                    <div className="h-12 flex items-center justify-end p-2.5 rounded-2xl bg-blue-100/20 ">
                        <h1 className="text-2xl text-gray-200">{input}</h1>
                    </div>
                    <div className="flex max-w-100 w-100 min-h-12 overflow-y-auto items-center justify-start p-2.5 bg-amber-50 flex-1 rounded-2xl bg-blue-100/20">
                        {loading ?
                        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /> :
                        <h1 className="text-l text-gray-200">{answer}</h1>}
                        
                    </div>
                    
                </div>
                <div className="grid grid-cols-4 gap-2.5">
                
                    
                    <CalcButton label="(" onClick={buttonClicked} bgClass="bg-blue-950"/>
                    <CalcButton label=")" onClick={buttonClicked} bgClass="bg-blue-950"/>
                    <CalcButton label="%" onClick={buttonClicked} bgClass="bg-blue-950"/>
                    <CalcButton label="AC" onClick={buttonClicked} bgClass="bg-blue-950"/>

                    <CalcButton label="7" onClick={buttonClicked} bgClass="bg-blue-950"/>
                    <CalcButton label="8" onClick={buttonClicked} bgClass="bg-blue-950"/>
                    <CalcButton label="9" onClick={buttonClicked} bgClass="bg-blue-950"/>
                    <CalcButton label="/" onClick={buttonClicked} bgClass="bg-blue-950"/>

                    <CalcButton label="4" onClick={buttonClicked} bgClass="bg-blue-950"/>
                    <CalcButton label="5" onClick={buttonClicked} bgClass="bg-blue-950"/>
                    <CalcButton label="6" onClick={buttonClicked} bgClass="bg-blue-950"/>
                    <CalcButton label="x" onClick={buttonClicked} bgClass="bg-blue-950"/>

                    <CalcButton label="1" onClick={buttonClicked} bgClass="bg-blue-950"/>
                    <CalcButton label="2" onClick={buttonClicked} bgClass="bg-blue-950"/>
                    <CalcButton label="3" onClick={buttonClicked} bgClass="bg-blue-950"/>
                    <CalcButton label="-" onClick={buttonClicked} bgClass="bg-blue-950"/>

                    <CalcButton label="0" onClick={buttonClicked} bgClass="bg-blue-950"/>
                    <CalcButton label="." onClick={buttonClicked} bgClass="bg-blue-950"/>
                    <CalcButton label="=" onClick={buttonClicked} bgClass="bg-blue-950"/>
                    <CalcButton label="+" onClick={buttonClicked} bgClass="bg-blue-950"/>
                </div>
            </div>
        </div>
    )
}