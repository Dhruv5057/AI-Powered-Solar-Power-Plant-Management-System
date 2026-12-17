import Device from "../models/Device.js";

export const registerDevice = async (req, res) => {
    try {
        const device = await Device.create(req.body);

        res.status(201).json(device);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};