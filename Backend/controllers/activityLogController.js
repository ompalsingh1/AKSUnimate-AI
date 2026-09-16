import ActivityLog from "../models/activityLogModel.js";

// Get activity logs (Owner only)
export const getActivityLogs = async (req, res) => {
    try {
        const { page = 1, limit = 20, action, entityType } = req.query;

        const filter = {};

        if (action) filter.action = action;
        if (entityType) filter.entityType = entityType;

        const logs = await ActivityLog.find(filter)
            .populate("actor", "name email role")
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(Number(limit));

        const total = await ActivityLog.countDocuments(filter);

        res.status(200).json({
            total,
            page: Number(page),
            pages: Math.ceil(total / limit),
            logs,
        });
    } catch (error) {
        console.error("Get activity logs error:", error);

        res.status(500).json({
            message: "Server error while fetching activity logs",
        });
    }
};