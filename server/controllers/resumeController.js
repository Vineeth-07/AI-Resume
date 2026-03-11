import { extractTextFromPDF } from "../utils/extractText.js";
import { analyzeWithAI } from "../services/aiService.js";

export const analyzeResume = async (req, res) => {

try {

const filePath = req.file.path;

const resumeText = await extractTextFromPDF(filePath);

const analysis = await analyzeWithAI(resumeText);

res.json({ analysis });

} catch (error) {
console.error(error);
res.status(500).json({ error: "AI analysis failed" });
}

};