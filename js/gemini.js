const apiKey = ""; // The system will inject the key here at runtime

export async function generateSituationReport(eventData) {
    if (!eventData || eventData.length === 0) {
        throw new Error("No data available to analyze.");
    }

    // 1. Prepare the data context (Summarize to save tokens and focus the LLM)
    // We create a simplified string representation of the data
    const dataContext = eventData.map(e => 
        `- [${e.date}] ${e.type} in ${e.distEn}, ${e.prov}. Cause: ${e.cause}.`
    ).join("\n");

    // 2. Construct the prompt
    const prompt = `
    You are an AI analyst for the National Disaster Command Center (NDCC) in Laos. 
    Analyze the following list of flood events from 2025 and write a formal "Situation Report".
    
    The report must use the following structure:
    ### 1. Executive Summary
    (A brief overview of the situation)
    
    ### 2. Impact Analysis
    - **Most Affected Areas:** (Identify provinces/districts with high frequency)
    - **Event Types:** (Breakdown of Flash vs River floods)
    
    ### 3. Causal Assessment
    (Analyze the primary triggers like Typhoons or Heavy Rainfall)
    
    ### 4. Recommended Actions
    (Suggest 3 strategic actions for the government/responders based on this specific data)

    ---
    **Data to Analyze:**
    ${dataContext}
    `;

    // 3. Call Gemini API
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: prompt }]
                }]
            })
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        return data.candidates[0].content.parts[0].text;

    } catch (error) {
        console.error("Gemini API Error:", error);
        throw error;
    }
}