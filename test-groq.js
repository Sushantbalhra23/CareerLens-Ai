require('dotenv').config({ path: 'backend/.env' });
const OpenAI = require('openai');
const openai = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
});

async function test() {
    try {
        const completion = await openai.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            max_tokens: 6000,
            messages: [{ role: "user", content: "Test" }]
        });
        console.log("Success:", completion.choices[0].message.content);
    } catch (e) {
        console.error("Error:", e.message);
    }
}
test();
