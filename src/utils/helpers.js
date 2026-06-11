export function routeAgent(userInput) {
  const text = userInput.toLowerCase();

  if (/[+\-*/]/.test(text) || text.includes("calculate")) {
    return "calculator";
  }

  if (
    text.includes("file") ||
    text.includes("create") ||
    text.includes("read") ||
    text.includes("folder") ||
    text.includes("list")
  ) {
    return "file";
  }

  return null;
}
