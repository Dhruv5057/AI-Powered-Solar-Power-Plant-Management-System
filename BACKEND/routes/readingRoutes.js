import express from "express";
import { getReadings, addReading, getLatestReading, getHistoricalReadings, getStatistics} from "../controllers/readingController.js";

const router = express.Router();

router.get("/", getReadings);
router.post("/", addReading);
router.get("/latest/:deviceId", getLatestReading);
router.get("/history/:deviceId", getHistoricalReadings);
router.get("/stats/:deviceId", getStatistics);

export default router;