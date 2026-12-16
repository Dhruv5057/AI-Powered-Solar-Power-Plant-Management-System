import express from "express";
import { getReadings, addReading, getLatestReading, getHistoricalReadings} from "../controllers/readingController.js";

const router = express.Router();

router.get("/", getReadings);
router.post("/", addReading);
router.get("/latest/:deviceId", getLatestReading);
router.get("/history/:deviceId", getHistoricalReadings);

export default router;