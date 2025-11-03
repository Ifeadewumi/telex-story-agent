import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateStory(phrase: string): Promise<string> {
  const prompt = `
Write a self-contained, imaginative, and coherent story inspired by "${phrase}", 
keeping it under 250 words. Conclude the story with a satisfying final line. 
After writing, briefly validate that the story is imaginative, coherent, concludes effectively, 
and stays within the word limit; self-correct if necessary before finalizing the output.
`;

  const completion = await openai.chat.completions.create({
    model: "openai/gpt-oss-20b",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 500,
    temperature: 0.8,
  });

  const story = completion.choices[0].message?.content || "Something went wrong.";
  return story.trim();
}
