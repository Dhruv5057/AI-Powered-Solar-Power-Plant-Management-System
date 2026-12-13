import mongoose from "mongoose";

const readingSchema = new mongoose.Schema({
    slotStart: {
        type: Date,
        index: true
    },

    device_id: String,
    device_state: String,
    fw_version: String,

    temperature: Number,
    humidity: Number,

    voltage_battery: Number,
    voltage_solar_panel: Number,
    running_current: Number,
    avg_current: Number,

    motor_speed: Number,
    panel_location: String,
    battery_percentage: Number,

    connectivity_status: String,
    error_code: String,
    total_runtime: Number,

    dbg_accel_output: String,
    dbg_gyro_output: String,
    dbg_motor_status_0: String,
    dbg_motor_status_1: String,

    general_status: String,

    timestamp: {
        type: Date,
        default: Date.now
    }
});

readingSchema.index(
    { device_id: 1, slotStart: 1 },
    { unique: true }
);

const Reading = mongoose.model("Reading", readingSchema);

export default Reading;