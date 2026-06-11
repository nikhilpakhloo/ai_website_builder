export const calculatorToolDefinitions = [
  {
    type: "function",
    function: {
      name: "calcAgent",
      description: "Use this for exact BigInt math calculations.",
      parameters: {
        type: "object",
        properties: {
          a: { type: "string" },
          b: { type: "string" },
          operation: {
            type: "string",
            enum: ["add", "subtract", "multiply", "divide"],
          },
        },
        required: ["a", "b", "operation"],
      },
    },
  },
];
