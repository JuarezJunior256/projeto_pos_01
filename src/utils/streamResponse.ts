import { openai } from "../clients/openai";
import { IHistory } from "./type";

export async function streamResponse(
  history: IHistory[],
  system = "Você é um assistente útil e prestativo.",
): Promise<string> {
  let fullResponse = "";

  const stream = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: system,
      },
      ...history,
    ],
    stream: true,
  });

  for await (const chunck of stream) {
    const delta = chunck.choices[0].delta.content;
    if (delta) {
      process.stdout.write(delta);
      fullResponse += delta;
    }
  }

  return fullResponse;
}
