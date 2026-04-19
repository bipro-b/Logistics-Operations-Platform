import express from "express";
import {
  createDriver,
  getDrivers,
  updateDriver,
  deleteDriver
} from "../controllers/driverController.js";

const router = express.Router();

router.post("/", createDriver);
router.get("/", getDrivers);
router.put("/:id", updateDriver);
router.delete("/:id", deleteDriver);

export default router;