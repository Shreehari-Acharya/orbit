import ai from "../lib/gemini.js";

// Query Optimiser Agent
export async function contentCurator(urls) {
    const response = await ai.models.generateContent({
        
        model: "gemini-2.5-pro",
        contents: `You have to club all the unique information and points from various sources to
        generate a comprehensive and detailed response. These are the urls from where you have to 
        gather information. ${urls} Make sure to not repeat any points and information`,
        config: {
            tools: [
                {urlContext: {}},
            ]
        }
    });

    const usedURLS = response.candidates?.[0]?.urlContextMetadata?.urlMetadata
        ?.filter(item => item.urlRetrievalStatus === "URL_RETRIEVAL_STATUS_SUCCESS")
        .map(item => item.retrievedUrl) || [];
    console.log("Used URLs:", usedURLS);
    return response.text;
}



