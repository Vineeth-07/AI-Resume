import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

// check if key exists
if (!process.env.OPENAI_API_KEY) {
  throw new Error("OPENAI_API_KEY is missing. Check your .env file.");
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export const analyzeWithAI = async (resumeText) => {

  try {

    const prompt = `
You are an expert technical recruiter.

Analyze the following resume and return:

1. ATS score out of 100
2. Missing technical skills
3. Resume improvement suggestions
4. Overall feedback

Resume:
${resumeText}
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: prompt
        }
      ],
    });

    return response.choices[0].message.content;

  } catch (error) {
    console.error("OpenAI Error:", error);
    throw new Error("AI analysis failed");
  }

};