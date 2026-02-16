//main logic (start ponit of the application)
import { collectionRouter } from "./modules/collection/index.js";
import { booksRouter } from "./modules/books/index.js";
import { connectDB } from "./DB/database.connection.js";
import { logsRouter } from "./modules/log/index.js";
import { PORT } from "../config/config.service.js";
import express from "express";

// import { collectionRouter } from "./modules/collection/index.js";

const bootstrap = async () => {
  const app = express();

  // global middleware
  app.use(express.json());

  //DB
  await connectDB();

  //routing
  app.get("/", (req, res, next) => {
    return res.status(200).json({ message: "Hello Tonii!" });
  });

  //module routing
  app.use("/collection", collectionRouter);
  app.use("/books", booksRouter);
  app.use("/logs", logsRouter);

  //error handler middlewareS
  app.use((error, req, res, next) => {
    const status = error.cause?.status ?? 500;
    return res.status(status).json({
      message: "Global error handler",
      error: error.message,
      stack: error.stack,
    });
  });

  //invalid route handler
  app.use("{/*dummy}", (req, res, next) => {
    return res.status(404).json({ message: "Ivalid route" });
  });

  app.listen(PORT, () => {
    console.log(`Example app listening at http://localhost:${PORT}`);
  });
};
//to call it in main.js
export default bootstrap;
