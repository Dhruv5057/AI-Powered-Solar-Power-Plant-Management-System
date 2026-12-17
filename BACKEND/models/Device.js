import mongoose from "mongoose";

const deviceSchema = new mongoose.Schema({
    device_id: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    uppercase: true
},

device_name: {
    type: String,
    required: true,
    trim: true
},

location: {
    type: String,
    required: true,
    trim: true
},


    installation_date: Date,

    capacity_kw: {
        type: Number,  
        min: 0  
    },

    is_active: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

const Device = mongoose.model("Device", deviceSchema);

export default Device;