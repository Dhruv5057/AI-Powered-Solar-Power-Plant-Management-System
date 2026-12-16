import express from "express";
import { getReadings, addReading, getLatestReading} from "../controllers/readingController.js";

const router = express.Router();

router.get("/", getReadings);
router.post("/", addReading);
router.get("/latest/:deviceId", getLatestReading);

export default router;