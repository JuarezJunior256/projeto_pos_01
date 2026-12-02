import * as readline from "node:readline/promises";
import { IHistory } from "./utils/type";
import { streamResponse } from "./utils/streamResponse";

const systemPrompt = process.argv[2];

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const history: IHistory[] = [];

while (true) {
  const userPrompt = await rl.question(
    `Digite sua pergunta ou "sair" para encerrar: `,
  );

  if (userPrompt.toLowerCase() === "sair") {
    console.log("Encerrando o chatbot...");
    break;
  }

  history.push({ role: "user", content: userPrompt });

  process.stdout.write("Aguarde, estou pensando...\n");

  const fullResponse = await streamResponse(history, systemPrompt);

  history.push({ role: "assistant", content: fullResponse });
}
