import ActivityLog from "../models/activityLogModel.js";

export const logActivity = async ({
    actor,
    action,
    entityType,
    entityId = null,
    description = "",
    metadata = {},
}) => {
    try {
        await ActivityLog.create({
            actor,
            action,
            entityType,
            entityId,
            description,
            metadata,
        });
    } catch (error) {
        // Activity logging should never break the main operation
        console.error("Activity log error:", error.message);
    }
};