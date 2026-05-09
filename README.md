# 🛠️ Agentic Tool-Calling System

An intelligent Node.js backend that demonstrates **agentic LLM behaviour**. The AI receives a natural language query, autonomously decides which tool to call (if any), executes it, and returns a final answer. 

This project runs **100% locally**, using local models, and requires no paid APIs or cloud dependencies.

> **Task 2 of Technical Assessment**

---

## ✨ Features

- **Autonomous Decision Making**: The LLM analyzes your prompt and picks the correct tool.
- **3 Custom Tools Built-in**:
  1. `get_weather` - Retrieves mock weather data for any city.
  2. `calculate` - Performs arithmetic (add, subtract, multiply, divide).
  3. `search_documents` - Searches through a local, static list of documents.
- **Zero-Tool Passthrough**: If a tool is not needed (e.g., "What is the capital of France?"), the LLM answers from its own knowledge base without invoking a tool.
- **Terminal Observability**: Real-time logging of the agent's thought process, tool selection, and outputs.

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

1. **[Node.js](https://nodejs.org/)** (v18 or higher)
2. **[Ollama](https://ollama.com/)** (To run the local LLM)

---

## 🚀 Step-by-Step Installation

### 1. Start Ollama & Download the Model
Make sure the Ollama app is running on your machine. Then, open your terminal and download the `llama3.2` model:
```bash
ollama pull llama3.2
```
*(Note: This is a 2GB download and might take a few minutes depending on your internet speed).*

### 2. Clone/Open the Project
Navigate to the project folder in your terminal:
```bash
cd agentic-tools
```

### 3. Install Dependencies
Install all required Node.js packages (Express, LangChain, Zod):
```bash
npm install
```

---

## 🏃‍♂️ Running the Server

Start the backend server using:
```bash
npm start
```
If successful, you will see the following output in your terminal:
```text
🚀 Agentic Tool-Calling System running on http://localhost:3001
📡 Endpoint: POST http://localhost:3001/agent
──────────────────────────────────────────────────
```

---

## 🧪 How to Test the API

The application exposes a single endpoint: **`POST /agent`**.
You can test it using **Postman** or your **Terminal**.

### Option A: Using Postman (Recommended for Visual Testing)
1. Create a new request in Postman.
2. Set the method to **POST** and URL to `http://localhost:3001/agent`
3. Go to the **Body** tab, select **raw**, and choose **JSON** from the dropdown.
4. Paste one of the test queries below and click Send!

**Body Example:**
```json
{
  "query": "What is the weather in Mumbai?"
}
```

### Option B: Using Windows PowerShell
Open a new PowerShell window and paste these commands:

**1. Test Weather Tool:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3001/agent" -Method POST -ContentType "application/json" -Body '{"query": "What is the weather in Mumbai?"}'
```

**2. Test Calculator Tool:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3001/agent" -Method POST -ContentType "application/json" -Body '{"query": "What is 45 multiplied by 12?"}'
```

**3. Test Search Tool:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3001/agent" -Method POST -ContentType "application/json" -Body '{"query": "Search for documents about React"}'
```

**4. Test "No Tool Needed" Case:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3001/agent" -Method POST -ContentType "application/json" -Body '{"query": "What is the capital of France?"}'
```

### Option C: Using Mac/Linux Terminal (cURL)
Open your terminal and paste these commands:

```bash
# Test Weather Tool
curl -X POST http://localhost:3001/agent \
  -H "Content-Type: application/json" \
  -d '{"query": "What is the weather in Mumbai?"}'

# Test Calculator Tool
curl -X POST http://localhost:3001/agent \
  -H "Content-Type: application/json" \
  -d '{"query": "What is 45 multiplied by 12?"}'

# Test Search Tool
curl -X POST http://localhost:3001/agent \
  -H "Content-Type: application/json" \
  -d '{"query": "Search for documents about React"}'

# Test "No Tool Needed" Case
curl -X POST http://localhost:3001/agent \
  -H "Content-Type: application/json" \
  -d '{"query": "What is the capital of France?"}'
```

---

## 🖥️ What to Expect in the Terminal Logging

When you send a request, look at the terminal where `npm start` is running. You will see the agent's real-time thought process.

**Example output when a tool is used:**
```text
════════════════════════════════════════════════════════════
📨 Incoming query: "What is 45 multiplied by 12?"
════════════════════════════════════════════════════════════

🔧 Tool Selected: calculate
📥 Tool Input: {"operation":"multiply","a":45,"b":12}
📦 Tool Result: {"operation":"multiply","a":45,"b":12,"result":540}

✅ Response sent to client
```

**Example output when NO tool is needed:**
```text
════════════════════════════════════════════════════════════
📨 Incoming query: "What is the capital of France?"
════════════════════════════════════════════════════════════

💬 No tool needed — LLM responding directly

✅ Response sent to client
```

---

## 📁 Project Structure

```text
agentic-tools/
├── package.json          # Dependencies & scripts
├── README.md             # This documentation
├── .gitignore            # Ignored files for GitHub
└── src/
    ├── index.js          # Express server setup (port 3001)
    ├── agent.js          # LangChain setup, agent logic & execution
    └── tools.js          # Definitions for the 3 custom tools
```

---
**Tech Stack:** `Node.js`, `Express`, `LangChain.js`, `Ollama (llama3.2)`
