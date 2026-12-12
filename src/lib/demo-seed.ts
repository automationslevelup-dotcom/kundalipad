import { MongoClient } from "mongodb";

/**
 * FAKE demo records only. Adapt collection names and fields to the KundaliPad app's schema.
 * Never copy real client data here.
 */
export const demoData = {
  clients: [
    { _id: "demo-c1", name: "Demo Client A", birthDate: "1990-01-01", birthTime: "06:00", birthPlace: "Jaipur", tags: ["sample", "career"], notes: "Fake record for demo." },
    { _id: "demo-c2", name: "Demo Client B", birthDate: "1992-05-15", birthTime: "14:30", birthPlace: "Varanasi", tags: ["sample", "milan"], notes: "Fake record for demo.", familyOf: "demo-c1" },
    { _id: "demo-c3", name: "Demo Client C", birthDate: "1985-10-20", birthTime: "21:15", birthPlace: "Pune", tags: ["sample"], notes: "Fake record for demo." },
  ],
  prescriptions: [
    { _id: "demo-p1", clientId: "demo-c1", upay: ["Sample upay: Thursday daan"], ratna: "Pukhraj (sample)", createdAt: "2026-01-01" },
    { _id: "demo-p2", clientId: "demo-c3", upay: ["Sample upay: mantra jaap"], ratna: "Moti (sample)", createdAt: "2026-01-02" },
  ],
};

export async function resetDemo(): Promise<void> {
  const uri = process.env.DEMO_MONGODB_URI;
  const dbName = process.env.DEMO_MONGODB_DB || "kundalipad_demo";
  if (!uri) throw new Error("DEMO_MONGODB_URI is not set");
  // Guards against wiping a real database through misconfiguration.
  if (!dbName.toLowerCase().includes("demo") || dbName === (process.env.MONGODB_DB || "kundalipad_site")) {
    throw new Error("DEMO_MONGODB_DB must be a separate database whose name contains 'demo'");
  }
  const client = await new MongoClient(uri, { serverSelectionTimeoutMS: 5000 }).connect();
  try {
    const db = client.db(dbName);
    for (const [name, docs] of Object.entries(demoData)) {
      const col = db.collection<{ _id: string }>(name);
      await col.deleteMany({});
      await col.insertMany(docs.map((d) => ({ ...d })));
    }
  } finally {
    await client.close();
  }
}
