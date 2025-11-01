import ai from "../lib/gemini.js";
// Query Optimiser Agent
export async function answerSynthesizer(user_query, content) {
    const response = await ai.models.generateContent({
        
        model: "gemini-2.5-flash",
        contents: `answer the user query based on the below content in a comprehensive manner.
        Make sure the answer is detailed and covers all aspects of the user query.Make sure the 
        output is in markdown format with proper headings, subheadings, bullet points and code 
        snippets wherever necessary. Minimum of 60 words, and upto as you wish.
        user query : "${user_query}"
        content : "${content}"`,
    });
    // console.log(response.text);
    return response.text
}

