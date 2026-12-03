import "server-only";
import { readdir } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import { isArtifactKind, type ArtifactKind } from "@/config/artifacts";
import { modelsPath } from "@/config/museum";

export async function getArtifactModels(): Promise<ArtifactKind[]> {
  "use cache";
  cacheLife("days");
  try {
    const files = await readdir(path.join(process.cwd(), "public", modelsPath));
    return files.filter((file) => file.endsWith(".glb")).map((file) => file.slice(0, -4)).filter(isArtifactKind);
  } catch {
    return [];
  }
}
