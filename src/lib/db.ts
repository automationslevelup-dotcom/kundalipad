import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { MongoClient, MongoServerError, type Db } from "mongodb";
import type { ContactEntry, WaitlistEntry } from "./schemas";

const g = globalThis as unknown as { mongo?: Promise<Db>; fileQueue?: Promise<unknown> };

export function storageMode(): "mongodb" | "file" {
  if (process.env.MONGODB_URI) return "mongodb";
  // Vercel's filesystem is ephemeral, so never silently fall back in production.
  if (process.env.NODE_ENV === "production" && process.env.ALLOW_FILE_DB !== "true") {
    throw new Error("MONGODB_URI is required in production");
  }
  return "file";
}

export function getDb(): Promise<Db> {
  if (!g.mongo) {
    g.mongo = (async () => {
      const client = await new MongoClient(process.env.MONGODB_URI!, { serverSelectionTimeoutMS: 5000 }).connect();
      const db = client.db(process.env.MONGODB_DB || "kundalipad_site");
      await db.collection("waitlist").createIndex({ email: 1 }, { unique: true });
      await db.collection("ratelimits").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
      return db;
    })().catch((e) => { g.mongo = undefined; throw e; });
  }
  return g.mongo;
}

const dir = () => process.env.DATA_DIR || path.join(process.cwd(), ".data");

async function readFile<T>(name: string): Promise<T[]> {
  try {
    return JSON.parse(await fs.readFile(path.join(dir(), `${name}.json`), "utf8")) as T[];
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw e;
  }
}

/** Serialises read-modify-write so concurrent dev requests don't lose rows. */
function mutateFile<T, R>(name: string, fn: (rows: T[]) => R): Promise<R> {
  const run = (g.fileQueue ?? Promise.resolve()).then(async () => {
    const rows = await readFile<T>(name);
    const result = fn(rows);
    await fs.mkdir(dir(), { recursive: true });
    await fs.writeFile(path.join(dir(), `${name}.json`), JSON.stringify(rows, null, 2));
    return result;
  });
  g.fileQueue = run.catch(() => undefined);
  return run;
}

/** Returns false when the email is already on the list. */
export async function addToWaitlist(entry: WaitlistEntry): Promise<boolean> {
  if (storageMode() === "file") {
    return mutateFile<WaitlistEntry, boolean>("waitlist", (rows) => {
      if (rows.some((r) => r.email === entry.email)) return false;
      rows.push(entry);
      return true;
    });
  }
  try {
    await (await getDb()).collection("waitlist").insertOne({ ...entry });
    return true;
  } catch (e) {
    if (e instanceof MongoServerError && e.code === 11000) return false;
    throw e;
  }
}

export async function addContact(entry: ContactEntry): Promise<void> {
  if (storageMode() === "file") {
    await mutateFile<ContactEntry, void>("contact", (rows) => void rows.push(entry));
    return;
  }
  await (await getDb()).collection("contact").insertOne({ ...entry });
}

async function list<T>(name: "waitlist" | "contact"): Promise<T[]> {
  if (storageMode() === "file") return (await readFile<T>(name)).reverse();
  const docs = await (await getDb()).collection(name).find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).toArray();
  return docs as unknown as T[];
}
export const listWaitlist = () => list<WaitlistEntry>("waitlist");
export const listContacts = () => list<ContactEntry>("contact");
