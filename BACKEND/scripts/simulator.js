import { getSlotStart } from "../helpers/timeSlot.js";
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Reading from "../models/Readings.js";

dotenv.config();

await connectDB();

const generateReading = () => {
     const timestamp = new Date();

    return {
        slotStart: getSlotStart(timestamp),
        device_id: "SOLAR_001",
        device_state: "ACTIVE",
        temperature: Math.random() * 20 + 25,
        humidity: Math.random() * 30 + 40,
        voltage_battery: Math.random() * 2 + 11,
        voltage_solar_panel: Math.random() * 5 + 15,
        running_current: Math.random() * 3 + 2,
        timestamp: timestamp
    };
};

setInterval(async () => {
    try {
        const reading = generateReading();

        await Reading.findOneAndUpdate(
            {
                device_id: reading.device_id,
                slotStart: reading.slotStart
            },
            {
                $set: reading
            },
            {
                upsert: true
            }
        );

        console.log("Reading saved:", reading);

    } catch (error) {
        console.error("Error saving reading:", error.message);
    }
}, 3000);