import { calcAgent } from "./calculator/calculator.js";
import { createFile } from "./file/createFile.js";
import { readFile } from "./file/readFile.js";
import { listFiles } from "./file/listFiles.js";

export const availableTools = {
  calcAgent,
  createFile,
  readFile,
  listFiles,
};

export { calcAgent, createFile, readFile, listFiles };
export { calculatorToolDefinitions } from "./calculator/calculatorTool.js";
export { fileToolDefinitions } from "./file/fileTools.js";
