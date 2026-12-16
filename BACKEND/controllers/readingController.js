import Reading from "../models/Readings.js";

export const getReadings = async (req, res) => {
    try {
        const readings = await Reading.find();
        res.status(200).json(readings);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const addReading = async (req, res) => {
    try {
        const reading = await Reading.create(req.body);

        res.status(201).json(reading);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

export const getLatestReading = async (req, res) => {
    try {
        const { deviceId } = req.params;

        const reading = await Reading.findOne({
            device_id: deviceId
        }).sort({ timestamp: -1 });

        if (!reading) {
            return res.status(404).json({
                message: "Reading not found"
            });
        }

        res.status(200).json(reading);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};