import fs from "fs";

export function listFiles({ folderPath = "." }) {
  return fs.readdirSync(folderPath).join("\n");
}
