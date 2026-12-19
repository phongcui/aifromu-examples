// Chat Completions and streaming with the official openai SDK.
//
// npm install openai
// export AI_FROM_U_API_KEY="your-key"
// node chat.mjs
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://api.aifromu.com/v1",
  apiKey: process.env.AI_FROM_U_API_KEY,
});

const chat = await client.chat.completions.create({
  model: "sol-6.2",
  messages: [{ role: "user", content: "Write a haiku about clean code." }],
});
console.log(chat.choices[0].message.content);

const stream = await client.chat.completions.create({
  model: "terra",
  messages: [{ role: "user", content: "Count from 1 to 5." }],
  stream: true,
});
for await (const part of stream) {
  process.stdout.write(part.choices[0]?.delta?.content ?? "");
}
process.stdout.write("\n");
