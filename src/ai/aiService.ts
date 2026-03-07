const GROQ_API_KEY = process.env.GROQ_API_KEY || "";

export async function explainBug(code: string): Promise<string> {

    try {

        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${GROQ_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "llama-3.1-8b-instant",
                messages: [
                    {
                        role: "system",
                        content: "You are a programming assistant that explains bugs clearly."
                    },
                    {
                        role: "user",
                        content: `Explain the bug in this JavaScript code and suggest a fix:\n\n${code}`
                    }
                ]
            })
        });

        // check if request failed
        if (!response.ok) {
            const errorText = await response.text();
            console.error("Groq API HTTP error:", errorText);
            return "Groq API request failed.";
        }

        const data: any = await response.json();

        console.log("Groq response:", data);

        if (!data.choices || !data.choices[0]) {
            return "AI response format error.";
        }

        return data.choices[0].message.content;

    } catch (error) {

        console.error("Groq API error:", error);

        return "AI explanation could not be generated.";

    }

}