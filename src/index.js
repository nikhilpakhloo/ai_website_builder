import readline from "readline-sync";
import { runAgent } from "./agent/runAgent.js";
import { logAgentResponse } from "./utils/logger.js";

async function main() {
  while (true) {
    const userInput = readline.question("Ask anything:\n");

    if (userInput.toLowerCase() === "exit") break;

    const result = await runAgent(userInput);
    logAgentResponse(result);
  }
}

main();
