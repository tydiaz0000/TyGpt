export async function POST(req: Request) {
    try {
        const body = await req.json();
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${process.env.GEMINI_API_KEY}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: "You are a helpful math assistant. You provide answers to math questions in 50-100 words. Do not include any formatting or html, just use plain text in your response. Question: " + body.message,
                                },
                            ],
                        },
                    ],
                }),
            }
        );

        const data = await response.json();

        return Response.json({
            reply:
                data.candidates?.[0]?.content?.parts?.[0].text ??
                "No response",
        });

    } catch (error) {
        console.error(error);

        return Response.json(
            {
                error: "Failed to generate response",
            },
            {
                status: 500,
            }
        );
    }
}