import { Router } from "express";
import {
  createBooksWithValidation,
  createAuthor,
  createCappedCollection,
  createIndexOnTitle,
} from "./collection.service.js";

const router = Router();


// 1. Create an explicit collection named “books” with a validation rule to ensure that each
// document has a non-empty “title” field. (0.5 Grade)
// • URL: POST /collection/books
router.post("/books", async (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({
      message: "Title is required",
    });
  }
  await createBooksWithValidation(title);
  return res.status(201).json({
    message: "Collection created successfully with validation",
    collectionName: title,
  });
});

// 2. Create an implicit collection by inserting data directly into a new collection named
// “authors”. (0.5 Grade)
// • URL: POST /collection/authors
router.post("/authors", async (req, res) => {
  const result = await createAuthor(req.body);
  return res.status(201).json({
    message: "Author added and collection created implicitly",
    data: { result },
  });
});

// 3. Create a capped collection named “logs” with a size limit of 1MB. (0.5 Grade)
// • URL: POST /collection/logs/capped

router.post("/logs/capped", async (req, res) => {
  await createCappedCollection();
  return res.status(201).json({
    message:
      "Capped collection 'logs' created successfully with 1MB size limit",
    data: {
      collectionName: "logs",
      capped: true,
      sizeLimit: "1MB",
    },
  });
});

// 4. Create an index on the books collection for the title field. (0.5 Grade)
// • URL: POST /collection/books/index


router.post("/books/index", async (req, res) => {
  const result = await createIndexOnTitle();
  return res.status(201).json({
    message: "Index created successfully on 'title' field",
    data: {
      indexName: result,
      collection: "books",
      field: "title",
    },
  });
});

export default router;
