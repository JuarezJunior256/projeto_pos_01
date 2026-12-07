import { openai } from "../clients/openai";
import { ContextWindow } from "../contextWindow";
import { generateWithCritique } from "./generateWithCritique";

export async function summarizeHistory(
  contextWindow: ContextWindow,
): Promise<string> {
  const messages = contextWindow.getMessages();

  const systemPrompt = `Você é um assistente de IA que fornece resumos concisos e claros das conversas. Seu objetivo é capturar os pontos principais, decisões e informações importantes discutidas na conversa.`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: systemPrompt,
      },
      ...contextWindow.getMessages(),
    ],
    stream: false,
  });

  return response.choices[0]?.message?.content ?? "";
}
