import { db } from "../../DB/database.connection.js";

export const insertLog = async (logData) => {
  const result = await db.collection("logs").insertOne({
    ...logData,
    timestamp: new Date(), 
  });

  if (!result.acknowledged) {
    throw new Error("Failed to insert log", {
      cause: { status: 500 },
    });
  }

  return result;
};