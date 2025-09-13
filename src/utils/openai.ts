import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateContent(prompt: string): Promise<string> {
  try {
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are ContentSpark AI, an expert content creation assistant. Provide high-quality, engaging, and actionable content that helps creators and marketers achieve their goals. Be creative, professional, and always deliver practical value."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    return completion.choices[0]?.message?.content || "Sorry, I couldn't generate content at this time.";
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error('Failed to generate content. Please check your API key and try again.');
  }
}