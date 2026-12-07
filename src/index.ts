import { openai } from "./clients/openai";
import { ContextWindow } from "./contextWindow";
import { generateWithCritique } from "./utils/generateWithCritique";
import { summarizeHistory } from "./utils/summarizeHistory";
import { withRetry } from "./utils/withRetry";

const contextWindow = new ContextWindow();

const PERSONAS = {
  juridico:
    "Você é um advogado especializado em direito tributário, com amplo conhecimento sobre legislação fiscal e regulamentos relacionados a impostos.",
  contabilidade:
    "Você é um contador experiente, com profundo conhecimento em práticas contábeis, normas financeiras e gestão de registros contábeis.",
  tecnologia:
    "Você é um especialista em tecnologia da informação, com amplo conhecimento em desenvolvimento de software, infraestrutura de TI e tendências tecnológicas.",
} as const;

const contract = `
  clausula 1: O presente contrato estabelece as condições para a prestação de serviços de consultoria tributária e contábil, incluindo a análise de obrigações fiscais e a elaboração de relatórios financeiros.
  clausula 2: As partes concordam em manter a confidencialidade de todas as informações compartilhadas durante a vigência deste contrato, incluindo dados financeiros e estratégias empresariais.
  `;

function contractAnalysisPrompt(params: {
  contractText: string;
  clientType: "pf" | "pj";
  levelOfDetail: "high" | "medium" | "low";
}): string {
  return `Voce recebera um contrato se o cliente é ${params.clientType === "pf" ? "pessoa física" : "pessoa jurídica"} e o nível de detalhamento solicitado é ${params.levelOfDetail}. Analise o seguinte contrato e identifique possíveis riscos legais ou cláusulas que possam ser problemáticas: ${params.contractText}`;
}

async function chatWithPersona(
  persona: keyof typeof PERSONAS,
  question: string,
) {
  await withRetry(async () => {
    const systemPrompt = PERSONAS[persona];
    contextWindow.addUserMessage(question);
    const response = await generateWithCritique(systemPrompt, contextWindow);
    contextWindow.addAssistantMessage(response);
    console.log(
      `\n\nResposta do ChatGPT com persona ${persona.toLocaleUpperCase()}:\n\n${response}`,
    );
  });
}

await chatWithPersona(
  "juridico",
  contractAnalysisPrompt({
    contractText: contract,
    clientType: "pj",
    levelOfDetail: "high",
  }),
);

await chatWithPersona("juridico", "qual foi minha primeira pergunta");

console.log("*".repeat(50));
await summarizeHistory(contextWindow);
console.log("*".repeat(50));
