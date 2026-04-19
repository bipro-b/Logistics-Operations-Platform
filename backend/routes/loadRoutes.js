import express from "express";
import {
  createLoad,
  getLoads,
  updateLoad,
  deleteLoad
} from "../controllers/loadController.js";

const router = express.Router();

router.post("/", createLoad);
router.get("/", getLoads);
router.put("/:id", updateLoad);
router.delete("/:id", deleteLoad);

export default router;