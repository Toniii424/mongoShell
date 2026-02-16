import { db } from "../../DB/database.connection.js";
// 5.Insert one document into books collection
export const insertOneBook = async (bookData) => {
  const result = await db.collection("books").insertOne(bookData);
  if (!result.acknowledged) {
    throw new Error("Failed to insert book", {
      cause: { status: 500 },
    });
  }

  return result;
};
//6.Insert multiple documents into books collection
export const insertManyBooks = async (booksArray) => {
  if (!Array.isArray(booksArray) || booksArray.length < 3) {
    throw new Error("At least three books are required", {
      cause: { status: 400 },
    });
  }
  const result = await db.collection("books").insertMany(booksArray);

  if (!result.acknowledged) {
    throw new Error("Failed to insert books", {
      cause: { status: 500 },
    });
  }

  return result;
};
// 8.Update a book by title
export const updateBookByTitle = async (title, updateData) => {
  const result = await db
    .collection("books")
    .updateOne({ title: title }, { $set: updateData });

  if (result.matchedCount === 0) {
    throw new Error(`Book with title "${title}" not found`, {
      cause: { status: 404 },
    });
  }

  if (!result.acknowledged) {
    throw new Error("Failed to update book", {
      cause: { status: 500 },
    });
  }

  return result;
};
// 9.Find a book by title
export const findBookByTitle = async (title) => {
  const book = await db.collection("books").findOne({ title: title });

  if (!book) {
    throw new Error(`Book with title "${title}" not found`, {
      cause: { status: 404 },
    });
  }

  return book;
};
//10. Find books by year range
export const findBooksByYearRange = async (from, to) => {
  const books = await db
    .collection("books")
    .find({
      year: {
        $gte: parseInt(from),
        $lte: parseInt(to),
      },
    })
    .toArray();

  return books;
};
//11. Find books where the genre includes the specified genre
export const findBooksByGenre = async (genre) => {
  const books = await db
    .collection("books")
    .find({
      genre: genre,
    })
    .toArray();

  return books;
};
//12. Skip first 2 books, limit to next 3, sorted by year descending
export const findBooksWithSkipLimit = async () => {
  const books = await db
    .collection("books")
    .find({})
    .sort({ year: -1 })
    .skip(2)
    .limit(3)
    .toArray();

  return books;
};

//13. Find books where year field is stored as an integer
export const findBooksWithIntegerYear = async () => {
  const books = await db
    .collection("books")
    .find({
      year: { $type: "int" },
    })
    .toArray();

  return books;
};

export const findBooksExcludingGenres = async () => {
  // Find books where genre does NOT include "Horror" or "Science Fiction"
  const books = await db
    .collection("books")
    .find({
      genre: { $nin: ["Horror", "Science Fiction"] },
    })
    .toArray();

  return books;
};

//15. Delete all books published before 2000
export const deleteBooksBeforeYear = async (year) => {
  const result = await db.collection("books").deleteMany({
    year: { $lt: parseInt(year) },
  });

  if (!result.acknowledged) {
    throw new Error("Failed to delete books", {
      cause: { status: 500 },
    });
  }

  return result;
};
//16. Use aggregation to find all books published after 2000, sorted by year in descending order.
export const aggregateBooksAfter2000 = async () => {
  const books = await db
    .collection("books")
    .aggregate([
      {
        $match: { year: { $gt: 2000 } },
      },
      {
        $sort: { year: -1 },
      },
    ])
    .toArray();

  return books;
};

// 17.Aggregation: Filter books after 2000 and show only title, author, year
export const aggregateBooksAfter2000WithFields = async () => {
  const books = await db
    .collection("books")
    .aggregate([
      {
        $match: { year: { $gt: 2000 } },
      },
      {
        $project: {
          _id: 0,
          title: 1,
          author: 1,
          year: 1,
        },
      },
    ])
    .toArray();

  return books;
};

// 18.Aggregation: Unwind genres array into separate documents
export const aggregateUnwindGenres = async () => {

  const books = await db
    .collection("books")
    .aggregate([
      {
        $unwind: "$genres", 
      },
    ])
    .toArray();

  return books;
};

//
export const aggregateJoinBooksWithLogs = async () => {
  
  const books = await db
    .collection("books")
    .aggregate([
      {
        $lookup: {
          from: "logs", 
          localField: "_id", 
          foreignField: "bookId", 
          as: "bookLogs", 
        },
      },
    ])
    .toArray();

  return books;
};
