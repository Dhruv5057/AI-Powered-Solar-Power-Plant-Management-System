import mongoose from "mongoose";

const deviceSchema = new mongoose.Schema({
    device_id: {
        type: String,
        required: true,
        unique: true
    },

    device_name: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    installation_date: Date,

    capacity_kw: Number,

    is_active: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

const Device = mongoose.model("Device", deviceSchema);

export default Device;