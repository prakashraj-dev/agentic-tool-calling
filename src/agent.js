import { ChatOllama } from "@langchain/ollama";
import { createToolCallingAgent, AgentExecutor } from "langchain/agents";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { tools } from "./tools.js";

// ──────────────────────────────────────────────
// Initialize the Ollama LLM (llama3.2, local)
// ──────────────────────────────────────────────
const llm = new ChatOllama({
  model: "llama3.2",
  temperature: 0,
});

// ──────────────────────────────────────────────
// Agent prompt — instructs the LLM on tool usage
// ──────────────────────────────────────────────
const prompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    `You are a helpful assistant with access to the following tools:

1. get_weather — retrieves weather data for a city
2. calculate — performs arithmetic (add, subtract, multiply, divide)
3. search_documents — searches a document collection by keyword

RULES:
- If the user asks about weather or temperature in a city, use get_weather.
- If the user asks to do math or arithmetic, use calculate.
- If the user asks to search for or find documents, use search_documents.
- For any other question, answer directly WITHOUT calling any tool.
- Always provide a clear, concise final answer based on the tool result or your own knowledge.`,
  ],
  ["human", "{input}"],
  ["placeholder", "{agent_scratchpad}"],
]);

// ──────────────────────────────────────────────
// Create the tool-calling agent & executor
// ──────────────────────────────────────────────
const agent = await createToolCallingAgent({ llm, tools, prompt });

const agentExecutor = new AgentExecutor({
  agent,
  tools,
  verbose: false,
  returnIntermediateSteps: true,
});

// ──────────────────────────────────────────────
// Execute the agent for a given query
// ──────────────────────────────────────────────
export async function executeAgent(query) {
  console.log(`\n${"═".repeat(60)}`);
  console.log(`📨 Incoming query: "${query}"`);
  console.log(`${"═".repeat(60)}`);

  try {
    const result = await agentExecutor.invoke({ input: query });

    // Detect if no tool was called
    if (!result.intermediateSteps || result.intermediateSteps.length === 0) {
      console.log(`\n💬 No tool needed — LLM responding directly`);
    }

    console.log(`\n✅ Response sent to client\n`);
    return result.output;
  } catch (error) {
    console.error(`\n❌ Agent Error: ${error.message}`);
    throw error;
  }
}
