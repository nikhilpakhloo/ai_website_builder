import { calculatorToolDefinitions } from "../tools/calculator/calculatorTool.js";
import { fileToolDefinitions } from "../tools/file/fileTools.js";
import { createConversation } from "../memory/conversation.js";

export const agents = {
  calculator: {
    name: "Calculator Agent",
    history: createConversation(
      "You are a calculator agent. Always use calcAgent for math. Never calculate yourself."
    ),
    tools: calculatorToolDefinitions,
  },
  file: {
    name: "File Agent",
    history: createConversation(
      "You are a file agent. Use file tools to create, read, and list files. Never fake file contents."
    ),
    tools: fileToolDefinitions,
  },
};
