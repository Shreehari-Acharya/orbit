import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GEMINI_API_KEY,
});


// Query Optimiser Agent
async function queryOptimiser(query) {
    const response = await ai.models.generateContent({
        
        model: "gemini-2.5-flash",
        contents: `Your sole task is to take the following query or sentence provided by the
        user and optimise it better in such a way that there is less ambiguity. Make sure when 
        I use the optimised query, I get relevant results from google seach engine. So make sure 
        it has good keywords and less grammatical or spelling mistakes. DO NOT format it into 
        markdown compatible or any other for that matter. Here is the query : "${query}"`,
    });
    // console.log(response.text);
    return response.text
}

async function main() {
    const query = "Best way to learn AI and ML in 2024";
    const optimisedQuery = await queryOptimiser(query);
    console.log(optimisedQuery)
}

main();


