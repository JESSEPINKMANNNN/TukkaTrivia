import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import type { DatabaseSchema } from "@/lib/types";
import { INITIAL_SEED_DATA } from "./seed";

const DB_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DB_DIR, "db.json");

// Fallback in-memory copy for read-only serverless filesystems
let memoryStore: DatabaseSchema | null = null;

function cloneSeed(): DatabaseSchema {
  return JSON.parse(JSON.stringify(INITIAL_SEED_DATA)) as DatabaseSchema;
}

export function readDb(): DatabaseSchema {
  try {
    if (!fs.existsSync(DB_PATH)) {
      const seed = cloneSeed();
      try {
        fs.mkdirSync(DB_DIR, { recursive: true });
        fs.writeFileSync(DB_PATH, JSON.stringify(seed, null, 2), "utf8");
      } catch {
        // Read-only filesystem: fall back to memory
      }
      memoryStore = seed;
      return seed;
    }
    const raw = fs.readFileSync(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as DatabaseSchema;
    memoryStore = parsed;
    return parsed;
  } catch {
    if (!memoryStore) {
      memoryStore = cloneSeed();
    }
    return memoryStore;
  }
}

export function writeDb(data: DatabaseSchema): void {
  memoryStore = data;
  try {
    fs.mkdirSync(DB_DIR, { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf8");
  } catch {
    // Gracefully keep updated in memory on read-only hosting
  }
}

export function newId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}
