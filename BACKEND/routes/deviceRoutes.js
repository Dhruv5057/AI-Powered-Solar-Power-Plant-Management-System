import express from "express";
import { registerDevice, getDevices, getDeviceById} from "../controllers/deviceController.js";

const router = express.Router();

router.post("/", registerDevice);
router.get("/", getDevices);
router.get("/:deviceId", getDeviceById);

export default router;