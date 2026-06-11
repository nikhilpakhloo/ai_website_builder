import fs from "fs";

export function createFile({ fileName, content }) {
  fs.writeFileSync(fileName, content, "utf-8");
  return `File created: ${fileName}`;
}
