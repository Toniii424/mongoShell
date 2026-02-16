import { Router } from "express";
import {
  insertOneBook,
  insertManyBooks,
  updateBookByTitle,
  findBookByTitle,
  findBooksByYearRange,
  findBooksByGenre,
  findBooksWithSkipLimit,
  findBooksWithIntegerYear,
  findBooksExcludingGenres,
  deleteBooksBeforeYear,
  aggregateBooksAfter2000,
  aggregateBooksAfter2000WithFields,
  aggregateUnwindGenres,
  aggregateJoinBooksWithLogs
} from "./books.service.js";
const router = Router();

// 5. Insert one document into the books collection. (0.5 Grade)
// • URL: POST /books

router.post("/", async (req, res) => {
  const result = await insertOneBook(req.body);
  return res.status(201).json({
    message: "Book inserted successfully",
    data: {
      insertedId: result.insertedId,
      acknowledged: result.acknowledged,
    },
  });
});

// 6. Insert multiple documents into the books collection with at least three records. (0.5 Grade)
// • URL: POST / books / batch

router.post("/batch", async (req, res) => {
  const result = await insertManyBooks(req.body.books);
  return res.status(201).json({
    message: "Books inserted successfully",
    data: {
      insertedCount: result.insertedCount,
      insertedIds: result.insertedIds,
      acknowledged: result.acknowledged,
    },
  });
});

// 8. Update the book with title “Future” change the year to be 2022. (0.5 Grade)
// • URL: PATCH/books/Future

router.patch("/:title", async (req, res) => {
  const { title } = req.params;
  const result = await updateBookByTitle(title, req.body);
  return res.status(200).json({
    message: "Book updated successfully",
    data: {
      matchedCount: result.matchedCount,
      modifiedCount: result.modifiedCount,
      acknowledged: result.acknowledged,
    },
  });
});

//9. Find a Book with title “Brave New World”. (0.5 Grade)
// • URL: GET /books/title => /books/title?title=Brave New World

router.get("/title", async (req, res) => {
  const { title } = req.query;

  if (!title) {
    return res.status(400).json({
      message: "Title query parameter is required",
    });
  }

  const book = await findBookByTitle(title);
  return res.status(200).json({
    message: "Book found successfully",
    data: book,
  });
});

// 10. Find all books published between 1890 and 2010. (0.5 Grade)
// • URL: GET /books/year => /books/year?from=1890&to=2010

router.get("/year", async (req, res) => {
  const { from, to } = req.query;

  if (!from || !to) {
    return res.status(400).json({
      message: "Both 'from' and 'to' query parameters are required",
    });
  }

  const books = await findBooksByYearRange(from, to);
  return res.status(200).json({
    message: "Books retrieved successfully",
    count: books.length,
    data: books,
  });
});

// 11. Find books where the genre includes "Science Fiction".(0.5 Grade)
// • URL: /books/genre?genre=Science Fiction

router.get("/genre", async (req, res) => {
  const { genre } = req.query;

  if (!genre) {
    return res.status(400).json({
      message: "Genre query parameter is required",
    });
  }

  const books = await findBooksByGenre(genre);
  return res.status(200).json({
    message: "Books retrieved successfully",
    count: books.length,
    data: books,
  });
});

// 12. Skip the first two books, limit the results to the next three, sorted by year in descending
// order. (0.5 Grade)
// • URL: GET /books/skip-limit
router.get("/limit", async (req, res) => {
  const books = await findBooksWithSkipLimit();
  return res.status(200).json({
    message: "Books retrieved successfully with skip and limit",
    count: books.length,
    data: books,
  });
});

// 13. Find books where the year field stored as an integer. (0.5 Grade)
// • URL: GET /books/year-integer

router.get("/yearInteger", async (req, res) => {
  const books = await findBooksWithIntegerYear();
  return res.status(200).json({
    message: "Books with integer year retrieved successfully",
    count: books.length,
    data: books,
  });
});

// 14. Find all books where the genres field does not include any of the genres "Horror" or
// "Science Fiction". (0.5 Grade)
// • URL: GET /books/exclude-genres
router.get("/exclude-genres", async (req, res) => {
  const books = await findBooksExcludingGenres();
  return res.status(200).json({
    message:
      "Books excluding Horror and Science Fiction retrieved successfully",
    count: books.length,
    data: books,
  });
});

// 15. Delete all books published before 2000. (0.5 Grade)
// • DELETE: GET /books/before-year?year=2000

router.delete("/before-year", async (req, res) => {
  const { year } = req.query;

  if (!year) {
    return res.status(400).json({
      message: "Year query parameter is required",
    });
  }

  const result = await deleteBooksBeforeYear(year);
  return res.status(200).json({
    message: `Books published before ${year} deleted successfully`,
    data: {
      deletedCount: result.deletedCount,
      acknowledged: result.acknowledged,
    },
  });
});

// 16. Using aggregation Functions, Filter books published after 2000 and sort them by year
// descending. (0.5 Grade)
// • URL: GET /books/aggregate1
router.get("/aggregate1", async (req, res) => {
  const books = await aggregateBooksAfter2000();
  return res.status(200).json({
    message: "Books published after 2000 retrieved using aggregation",
    count: books.length,
    data: books,
  });
});

// 17. Using aggregation functions, Find all books published after the year 2000. For each
// matching book, show only the title, author, and year fields. (0.5 Grade)
// • URL: GET /books/aggregate2

router.get("/aggregate2", async (req, res) => {
  const books = await aggregateBooksAfter2000WithFields();
  return res.status(200).json({
    message: "Books published after 2000 with selected fields",
    count: books.length,
    data: books,
  });
});

// 18. Using aggregation functions,break an array of genres into separate documents. (0.5 Grade)
// • URL: GET /books/aggregate3

router.get("/aggregate3", async (req, res) => {
  const books = await aggregateUnwindGenres();
  return res.status(200).json({
    message: "Genres unwound into separate documents",
    count: books.length,
    data: books,
  });
});

// 19. Using aggregation functions, Join the books collection with the logs collection. (1 Grade)
// • URL: GET /books/aggregate4
router.get("/aggregate4", async (req, res) => {
  const books = await aggregateJoinBooksWithLogs();
  return res.status(200).json({
    message: "Books joined with logs collection",
    count: books.length,
    data: books,
  });
});

export default router;
