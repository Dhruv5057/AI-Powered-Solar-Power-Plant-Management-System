import { getSlotStart } from "../helpers/timeSlot.js";
import Reading from "../models/Readings.js";


const generateReading = () => {
    const timestamp = new Date();

    return {
        slotStart: getSlotStart(timestamp),

        device_id: "SOLAR_001",
        device_state: "ACTIVE",
        fw_version: "1.0.0",

        temperature: Math.random() * 20 + 25,
        humidity: Math.random() * 30 + 40,

        voltage_battery: Math.random() * 2 + 11,
        voltage_solar_panel: Math.random() * 5 + 15,
        running_current: Math.random() * 3 + 2,
        avg_current: Math.random() * 2 + 2,

        motor_speed: Math.floor(Math.random() * 500 + 1000),
        panel_location: "Delhi",
        battery_percentage: Math.floor(Math.random() * 40 + 60),

        connectivity_status: "CONNECTED",
        error_code: "NONE",
        total_runtime: 3600,

        dbg_accel_output: "0.1,0.2,9.8",
        dbg_gyro_output: "0.01,0.02,0.03",
        dbg_motor_status_0: "ON",
        dbg_motor_status_1: "OFF",

        general_status: "NORMAL",

        timestamp: timestamp
    };
};

const saveIfNewSlot = async (payload) => {

    const { device_id, slotStart } = payload;

    const exists = await Reading.exists({
        device_id,
        slotStart
    });

    if (exists) {
        return {
            saved: false,
            slotStart
        };
    }

    await Reading.create(payload);

    return {
        saved: true,
        slotStart
    };
};

export const startTelemetrySimulation = (io) => {
    setInterval(async () => {
        try {
            const reading = generateReading();
            if (io) {
                io.emit("live_telemetry_update", reading);
            }

            const saveResult = await saveIfNewSlot(reading);

            if (saveResult.saved) {
                console.log("New 15-minute slot saved:", saveResult.slotStart);
            }

        } catch (error) {
            console.error("Error saving reading:", error.message);
        }
    }, 3000);
};