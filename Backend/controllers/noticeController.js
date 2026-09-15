import Notice from "../models/noticeModel.js";

// Create a notice
export const createNotice = async (req, res) => {
    try {
        const { title, content, audience, status } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required",
            });
        }

        const notice = await Notice.create({
            title,
            content,
            audience: audience || "all",
            status: status || "published",
            createdBy: req.user._id,
        });

        res.status(201).json({
            message: "Notice created successfully",
            notice,
        });
    } catch (error) {
        console.error("Create notice error:", error);

        res.status(500).json({
            message: "Server error while creating notice",
        });
    }
};


// Get published notices for the current user
export const getPublishedNotices = async (req, res) => {
    try {
        const userRole = req.user.role;

        let audienceFilter;

        if (userRole === "student") {
            audienceFilter = {
                $in: ["all", "students"],
            };
        } else if (userRole === "admin") {
            audienceFilter = {
                $in: ["all", "coordinators"],
            };
        } else {
            audienceFilter = {
                $in: ["all"],
            };
        }

        const notices = await Notice.find({
            status: "published",
            audience: audienceFilter,
        })
            .populate("createdBy", "name email role")
            .sort({ createdAt: -1 });

        res.status(200).json({
            notices,
        });
    } catch (error) {
        console.error("Get published notices error:", error);

        res.status(500).json({
            message: "Server error while fetching notices",
        });
    }
};


// Get all notices for Coordinator/Super Admin
export const getAllNotices = async (req, res) => {
    try {
        const notices = await Notice.find()
            .populate("createdBy", "name email role")
            .sort({ createdAt: -1 });

        res.status(200).json({
            notices,
        });
    } catch (error) {
        console.error("Get all notices error:", error);

        res.status(500).json({
            message: "Server error while fetching notices",
        });
    }
};


// Update a notice
export const updateNotice = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content, audience, status } = req.body;

        const notice = await Notice.findById(id);

        if (!notice) {
            return res.status(404).json({
                message: "Notice not found",
            });
        }

        if (title !== undefined) {
            notice.title = title;
        }

        if (content !== undefined) {
            notice.content = content;
        }

        if (audience !== undefined) {
            notice.audience = audience;
        }

        if (status !== undefined) {
            notice.status = status;
        }

        await notice.save();

        res.status(200).json({
            message: "Notice updated successfully",
            notice,
        });
    } catch (error) {
        console.error("Update notice error:", error);

        res.status(500).json({
            message: "Server error while updating notice",
        });
    }
};


// Delete a notice
export const deleteNotice = async (req, res) => {
    try {
        const { id } = req.params;

        const notice = await Notice.findById(id);

        if (!notice) {
            return res.status(404).json({
                message: "Notice not found",
            });
        }

        await notice.deleteOne();

        res.status(200).json({
            message: "Notice deleted successfully",
        });
    } catch (error) {
        console.error("Delete notice error:", error);

        res.status(500).json({
            message: "Server error while deleting notice",
        });
    }
};