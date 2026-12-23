import Reading from "../models/Readings.js";

export const getReadings = async (req, res) => {
    try {
        const readings = await Reading.find()
        .sort({ timestamp: -1 });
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

export const getHistoricalReadings = async (req, res) => {
    try {
        const { deviceId } = req.params;
        const { from, to } = req.query;

        if (!from || !to) {
            return res.status(400).json({
                message: "From and to dates are required"
            });
        }

        const startDate = new Date(from);
        const endDate = new Date(to);

        if (isNaN(startDate.getTime()) ||
            isNaN(endDate.getTime()) ||
            startDate >= endDate) {
            return res.status(400).json({
                message: "Invalid date range"
            });
        }

        const readings = await Reading.find({
            device_id: deviceId,
            slotStart: {
                $gte: startDate,
                $lt: endDate
            }
        }).sort({ slotStart: 1 });

        res.status(200).json(readings);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const getStatistics = async (req, res) => {
    try {
        const { deviceId } = req.params;
        const { from, to } = req.query;

            const filter = {
                device_id: deviceId
            };

           if (from || to) {
    if (!from || !to) {
        return res.status(400).json({
            message: "Both from and to dates are required"
        });
    }

    const startDate = new Date(from);
    const endDate = new Date(to);

    if (isNaN(startDate.getTime()) ||
        isNaN(endDate.getTime()) ||
        startDate >= endDate) {
        return res.status(400).json({
            message: "Invalid date range"
        });
    }

    filter.slotStart = {
        $gte: startDate,
        $lt: endDate
    };
}

        const stats = await Reading.aggregate([
            {
                $match: filter
            },
            {
                $group: {
                    _id: null,

                    avgTemperature: { $avg: "$temperature" },
                    maxTemperature: { $max: "$temperature" },
                    minTemperature: { $min: "$temperature" },

                    avgHumidity: { $avg: "$humidity" },
                    avgSolarVoltage: { $avg: "$voltage_solar_panel" },
                    avgBatteryPercentage: { $avg: "$battery_percentage" },

                    totalReadings: { $sum: 1 }
                }
            }
        ]);

        if (stats.length === 0) {
            return res.status(404).json({
                message: "No readings found"
            });
        }

        res.status(200).json(stats[0]);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};