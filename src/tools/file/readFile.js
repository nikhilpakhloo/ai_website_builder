import fs from "fs";

export function readFile({ fileName }) {
  if (!fs.existsSync(fileName)) {
    return `File not found: ${fileName}`;
  }

  return fs.readFileSync(fileName, "utf-8");
}
