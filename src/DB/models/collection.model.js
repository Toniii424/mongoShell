import { db } from "../database.connection.js";

export const collection = [];

export const collectionModel = await db.createCollection("collection");
