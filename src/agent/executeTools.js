import { availableTools } from "../tools/index.js";

export async function executeTools(toolCalls) {
  const toolMessages = [];

  for (const toolCall of toolCalls) {
    const toolName = toolCall.function.name;
    const toolArgs = JSON.parse(toolCall.function.arguments);
    const tool = availableTools[toolName];

    if (!tool) {
      throw new Error(`Tool not found: ${toolName}`);
    }

    const result = await tool(toolArgs);

    toolMessages.push({
      role: "tool",
      tool_call_id: toolCall.id,
      content: String(result),
    });
  }

  return toolMessages;
}
