import express from "express";
import { registerDevice, getDevices, getDeviceById, updateDevice} from "../controllers/deviceController.js";

const router = express.Router();

router.post("/", registerDevice);
router.get("/", getDevices);
router.get("/:deviceId", getDeviceById);
router.patch("/:deviceId", updateDevice);

export default router;