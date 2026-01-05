const API_KEY = import.meta.env.VITE_API_KEY;

const GeminiAPI = async(prompt) => {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt}] }]
        })
      }
    );
    
    const data = await response.json()
    const finalResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;
    return finalResponse
    }
    
  catch(error) {
    console.error('Error calling Gemini API: ', error)
    return {error: "Failed to call Gemini API"}
  }
}

export default GeminiAPI;
