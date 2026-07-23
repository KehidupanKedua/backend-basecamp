import { promises as fs } from "fs";
import path from "path";

const CONTENT_DIR = path.join(process.cwd(), "content");

/**
 * Read a lesson's MDX body from disk. `id` is "<levelSlug>/<lessonSlug>"
 * (matching the curriculum manifest). Runs at build time for SSG.
 * Returns null if the file doesn't exist (i.e. the lesson is still a draft).
 */
export async function getLessonSource(id: string): Promise<string | null> {
  const filePath = path.join(CONTENT_DIR, `${id}.mdx`);

  // Guard against path traversal — the resolved file must stay in CONTENT_DIR.
  if (!filePath.startsWith(CONTENT_DIR + path.sep)) return null;

  try {
    return await fs.readFile(filePath, "utf8");
  } catch {
    return null;
  }
}
