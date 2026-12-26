import { google } from '@ai-sdk/google';
import { generateText } from 'ai';

const model = google('gemini-3.5-flash-lite-lite');

const prompt = 'What is the capital of France?';

const result = await generateText({
  model,
  prompt,
});

console.log(result.text);
