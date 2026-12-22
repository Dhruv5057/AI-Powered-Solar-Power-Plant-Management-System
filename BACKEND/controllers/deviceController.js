import Device from "../models/Device.js";

export const registerDevice = async (req, res) => {
    try {
        const device = await Device.create(req.body);

        res.status(201).json(device);

    } catch (error) {

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Device ID already exists"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};

export const getDevices = async (req, res) => {
    try {
        const devices = await Device.find()
            .sort({ createdAt: -1 });

        res.status(200).json(devices);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch devices"
        });
    }
};

export const getDeviceById = async (req, res) => {
    try {
        const { deviceId } = req.params;

        const device = await Device.findOne({
            device_id: deviceId.trim().toUpperCase()
        });

        if (!device) {
            return res.status(404).json({
                message: "Device not found"
            });
        }

        return res.status(200).json(device);

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch device",
            error: error.message
        });
    }
};

export const updateDevice = async (req, res) => {
    try {
        const { deviceId } = req.params;

        const allowedUpdates = [
            "device_name",
            "location",
            "installation_date",
            "capacity_kw",
            "is_active"
        ];

        const updates = Object.keys(req.body ?? {});

        const isValidUpdate = updates.every((field) =>
            allowedUpdates.includes(field)
        );

        if (!isValidUpdate || updates.length === 0) {
            return res.status(400).json({
                message: "Invalid or empty update fields"
            });
        }

        const device = await Device.findOneAndUpdate(
            { device_id: deviceId.trim().toUpperCase() },
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!device) {
            return res.status(404).json({
                message: "Device not found"
            });
        }

        return res.status(200).json(device);

    } catch (error) {
        if (error.name === "ValidationError" ||
            error.name === "CastError") {
            return res.status(400).json({
                message: error.message
            });
        }

        return res.status(500).json({
            message: "Failed to update device"
        });
    }
};

export const deleteDevice = async (req, res) => {
    try {
        const { deviceId } = req.params;

        const device = await Device.findOneAndUpdate(
            { device_id: deviceId.trim().toUpperCase() },
            { $set: { is_active: false } },
            { new: true, runValidators: true }
        );

        if (!device) {
            return res.status(404).json({
                message: "Device not found"
            });
        }

        return res.status(200).json({
            message: "Device deactivated successfully",
            device
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to deactivate device"
        });
    }
};