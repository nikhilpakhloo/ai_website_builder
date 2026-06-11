import { ai } from "../config/groq.js";
import { MODEL } from "../constants/model.js";
import { agents } from "../agent/systemPrompt.js";
import { executeTools } from "./executeTools.js";
import { routeAgent } from "../utils/helpers.js";
import { normalConversation } from "../memory/conversation.js";

export async function runAgent(userInput) {
  const agentKey = routeAgent(userInput);
  const agent = agentKey ? agents[agentKey] : null;
  const history = agent ? agent.history : normalConversation;

  history.push({
    role: "user",
    content: userInput,
  });

  const request = {
    model: MODEL,
    messages: history,
  };

  if (agent) {
    request.tools = agent.tools;
    request.tool_choice = "auto";
  }

  const response = await ai.chat.completions.create(request);

  const message = response.choices[0].message;
  history.push(message);

  if (message.tool_calls) {
    const toolMessages = await executeTools(message.tool_calls);
    history.push(...toolMessages);

    const finalResponse = await ai.chat.completions.create({
      model: MODEL,
      messages: history,
    });

    const finalMessage = finalResponse.choices[0].message;
    history.push(finalMessage);

    return {
      agentName: agent.name,
      answer: finalMessage.content,
    };
  }

  return {
    agentName: agent?.name ?? "Assistant",
    answer: message.content,
  };
}
