import express from "express";
import { registerDevice, getDevices} from "../controllers/deviceController.js";

const router = express.Router();

router.post("/", registerDevice);
router.get("/", getDevices);

export default router;