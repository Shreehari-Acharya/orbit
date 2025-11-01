import ai from "../lib/gemini.js";

// Query Optimiser Agent
export async function queryOptimiser(query) {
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



