export const fileToolDefinitions = [
  {
    type: "function",
    function: {
      name: "createFile",
      description: "Create a file with content.",
      parameters: {
        type: "object",
        properties: {
          fileName: { type: "string" },
          content: { type: "string" },
        },
        required: ["fileName", "content"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "readFile",
      description: "Read content from a file.",
      parameters: {
        type: "object",
        properties: {
          fileName: { type: "string" },
        },
        required: ["fileName"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "listFiles",
      description: "List files in a folder.",
      parameters: {
        type: "object",
        properties: {
          folderPath: { type: "string" },
        },
      },
    },
  },
];
