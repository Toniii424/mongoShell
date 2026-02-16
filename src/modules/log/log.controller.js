
import { Router } from "express";
import { insertLog } from "./log.service.js";

const router = Router();

// 7. Insert a new log into the logs collection. (0.5 Grade)
// • URL: POST /logs
router.post("/", async (req, res) => {
  const result = await insertLog(req.body);
  return res.status(201).json({
    message: "Log inserted successfully",
    data: {
      insertedId: result.insertedId,
      acknowledged: result.acknowledged,
    },
  });
});

export default router;