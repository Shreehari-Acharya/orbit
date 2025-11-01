import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import data  from "../sampleData/searchResults.json" with { type: "json" };
dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GEMINI_API_KEY,
});


// Query Optimiser Agent
async function contentCurator(urls) {
    const response = await ai.models.generateContent({
        
        model: "gemini-2.5-pro",
        contents: `You have to club all the unique information and points from various sources to
        generate a comprehensive and detailed response. These are the urls from where you have to 
        gather information : ${urls}. Make sure to not repeat any points and information`,
    });
    // console.log(response.text);
    return response.text
}

async function main() {
    const urls = data.map(item => item.link);
    const curatedContent = await contentCurator(urls);
    console.log(curatedContent);
}

main();


