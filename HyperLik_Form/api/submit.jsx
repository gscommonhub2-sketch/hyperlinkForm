import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    await client.connect();
    const db = client.db("formDB");
    const collection = db.collection("submissions");

    await collection.insertOne(req.body);

    return res.status(200).json({ message: "Form submitted successfully!" });
  } catch (error) {
    return res.status(500).json({ message: "Database error" });
  }
}