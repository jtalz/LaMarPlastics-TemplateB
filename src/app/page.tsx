import { readFileSync } from "fs";
import path from "path";

export default function HomePage() {
  const html = readFileSync(
    path.join(process.cwd(), "src/content/homepage.html"),
    "utf8",
  );

  return <main dangerouslySetInnerHTML={{ __html: html }} />;
}
