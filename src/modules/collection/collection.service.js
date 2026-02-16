import { db } from "../../DB/database.connection.js";

export const createBooksWithValidation = async (title) => {
  const result = await db.createCollection(title, {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["title"],
        properties: {
          title: {
            bsonType: "string",
            minLength: 1,
          },
        },
      },
    },
  });

  if (!result) {
    throw new Error("Failed to create books collection", {
      cause: { status: 500 },
    });
  }

  return result;
};

export const createAuthor = async (authorData) => {
  const result = await db.collection("authors").insertOne(authorData);

  if (!result.acknowledged) {
    throw new Error("Failed to create author", {
      cause: { status: 500 },
    });
  }

  return result;
};

export const createCappedCollection = async () => {
  const result = await db.createCollection("logs", {
    capped: true,
    size: 1048576,
    max: 5000,
  });

  if (!result) {
    throw new Error("Failed to create capped collection", {
      cause: { status: 500 },
    });
  }

  return result;
};


export const createIndexOnTitle = async () => {
  // Create an index on the "title" field in the "books" collection
  const result = await db.collection("books").createIndex({ title: 1 });

  if (!result) {
    throw new Error("Failed to create index", {
      cause: { status: 500 },
    });
  }

  return result;
};

