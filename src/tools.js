import { DynamicStructuredTool } from "@langchain/core/tools";
import { z } from "zod";

// ──────────────────────────────────────────────
// Static document collection for search_documents
// ──────────────────────────────────────────────
const documents = [
  {
    id: 1,
    title: "Introduction to React",
    content:
      "A beginner's guide to React.js framework for building user interfaces with components, JSX, and the virtual DOM.",
  },
  {
    id: 2,
    title: "Node.js Best Practices",
    content:
      "Tips and patterns for building scalable, maintainable Node.js applications in production environments.",
  },
  {
    id: 3,
    title: "Understanding REST APIs",
    content:
      "Learn about RESTful architecture, HTTP methods, status codes, and modern API design principles.",
  },
  {
    id: 4,
    title: "Getting Started with Python",
    content:
      "Python programming fundamentals covering variables, data types, control flow, loops, and functions.",
  },
  {
    id: 5,
    title: "MongoDB Basics",
    content:
      "Introduction to NoSQL databases with MongoDB, covering documents, collections, and CRUD operations.",
  },
  {
    id: 6,
    title: "CSS Grid Layout",
    content:
      "Master modern CSS layout techniques using Grid for building responsive two-dimensional page layouts.",
  },
];

// ──────────────────────────────────────────────
// Tool 1: get_weather
// ──────────────────────────────────────────────
const getWeather = new DynamicStructuredTool({
  name: "get_weather",
  description:
    "Get the current weather for a given city. Use this tool when the user asks about weather, temperature, or climate conditions in a specific city or location.",
  schema: z.object({
    city: z.string().describe("The name of the city to get weather for"),
  }),
  func: async ({ city }) => {
    console.log(`\n🔧 Tool Selected: get_weather`);
    console.log(`📥 Tool Input: ${JSON.stringify({ city })}`);

    // Mock weather data
    const conditions = ["Sunny", "Partly Cloudy", "Cloudy", "Light Rain"];
    const mockWeather = {
      city,
      temperature: `${Math.floor(Math.random() * 15) + 20}°C`,
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      humidity: `${Math.floor(Math.random() * 30) + 50}%`,
    };

    const result = JSON.stringify(mockWeather);
    console.log(`📦 Tool Result: ${result}`);
    return result;
  },
});

// ──────────────────────────────────────────────
// Tool 2: calculate
// ──────────────────────────────────────────────
const calculate = new DynamicStructuredTool({
  name: "calculate",
  description:
    "Perform basic arithmetic calculations. Use this tool when the user asks to add, subtract, multiply, or divide numbers.",
  schema: z.object({
    operation: z
      .enum(["add", "subtract", "multiply", "divide"])
      .describe("The arithmetic operation to perform"),
    a: z.coerce.number().describe("The first number"),
    b: z.coerce.number().describe("The second number"),
  }),
  func: async ({ operation, a, b }) => {
    console.log(`\n🔧 Tool Selected: calculate`);
    console.log(`📥 Tool Input: ${JSON.stringify({ operation, a, b })}`);

    let result;
    switch (operation) {
      case "add":
        result = a + b;
        break;
      case "subtract":
        result = a - b;
        break;
      case "multiply":
        result = a * b;
        break;
      case "divide":
        if (b === 0) {
          const error = JSON.stringify({ error: "Division by zero is not allowed" });
          console.log(`📦 Tool Result: ${error}`);
          return error;
        }
        result = a / b;
        break;
    }

    const output = JSON.stringify({ operation, a, b, result });
    console.log(`📦 Tool Result: ${output}`);
    return output;
  },
});

// ──────────────────────────────────────────────
// Tool 3: search_documents
// ──────────────────────────────────────────────
const searchDocuments = new DynamicStructuredTool({
  name: "search_documents",
  description:
    "Search through a collection of documents by keyword. Use this tool when the user wants to search for, find, or look up documents or articles about a specific topic.",
  schema: z.object({
    query: z.string().describe("The search query to find relevant documents"),
  }),
  func: async ({ query }) => {
    console.log(`\n🔧 Tool Selected: search_documents`);
    console.log(`📥 Tool Input: ${JSON.stringify({ query })}`);

    const queryLower = query.toLowerCase();
    const results = documents.filter(
      (doc) =>
        doc.title.toLowerCase().includes(queryLower) ||
        doc.content.toLowerCase().includes(queryLower)
    );

    const output =
      results.length > 0
        ? JSON.stringify({ query, results, totalFound: results.length })
        : JSON.stringify({
            query,
            results: [],
            totalFound: 0,
            message: "No documents found matching your query",
          });

    console.log(`📦 Tool Result: ${output}`);
    return output;
  },
});

export const tools = [getWeather, calculate, searchDocuments];
