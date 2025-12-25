import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn('GEMINI_API_KEY is not set');
}

const genAI = new GoogleGenerativeAI(apiKey || '');
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

export async function generateCardBack(frontContent: string, promptFormat: string) {
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is missing');
  }

  const prompt = `
    You are an intelligent flashcard assistant.
    The user has provided the "Front" of a flashcard: "${frontContent}".
    The user wants the "Back" of the card to follow this format/instruction: "${promptFormat}".
    
    Generate ONLY the content for the back of the card. Keep it concise and helpful for learning.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    return text;
  } catch (error) {
    console.error('Error generating content with Gemini:', error);
    throw new Error('Failed to generate card content');
  }
}
