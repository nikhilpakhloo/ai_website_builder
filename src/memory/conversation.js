export function createConversation(systemPrompt) {
  return [
    {
      role: "system",
      content: systemPrompt,
    },
  ];
}

export const normalConversation = createConversation(
  "You are a friendly assistant. Answer normal conversation directly."
);
