import Resource from "../models/resourceModel.js";
import Subject from "../models/subjectModel.js";
import { deleteUploadedFile } from "../utils/fileUtils.js";

// Create a resource
export const createResource = async (req, res) => {
    try {
        const {
            title,
            description,
            type,
            subject,
            externalUrl,
        } = req.body;

        if (!title || !type || !subject) {
            return res.status(400).json({
                message: "Title, type and subject are required",
            });
        }

        const subjectExists = await Subject.findById(subject);

        if (!subjectExists) {
            return res.status(404).json({
                message: "Subject not found",
            });
        }

        if (!req.file && !externalUrl) {
            return res.status(400).json({
                message: "Either a file or externalUrl is required",
            });
        }

        const fileUrl = req.file
            ? `/uploads/${req.file.filename}`
            : "";

        const resource = await Resource.create({
            title,
            description,
            type,
            subject,
            fileUrl,
            externalUrl: externalUrl || "",
            uploadedBy: req.user._id,
        });

        res.status(201).json({
            message: "Resource created successfully",
            resource,
        });
    } catch (error) {
        console.error("Create resource error:", error);

        res.status(500).json({
            message: "Server error while creating resource",
        });
    }
};


// Get all resources
export const getResources = async (req, res) => {
    try {
        const resources = await Resource.find()
            .populate("subject", "name code branch semester")
            .populate("uploadedBy", "name email role")
            .sort({ createdAt: -1 });

        res.status(200).json({
            resources,
        });
    } catch (error) {
        console.error("Get resources error:", error);

        res.status(500).json({
            message: "Server error while fetching resources",
        });
    }
};


// Get resources for a subject
export const getResourcesBySubject = async (req, res) => {
    try {
        const { subjectId } = req.params;

        const subjectExists = await Subject.findById(subjectId);

        if (!subjectExists) {
            return res.status(404).json({
                message: "Subject not found",
            });
        }

        const resources = await Resource.find({
            subject: subjectId,
            status: "active",
        })
            .populate("subject", "name code branch semester")
            .sort({ type: 1, title: 1 });

        res.status(200).json({
            resources,
        });
    } catch (error) {
        console.error("Get subject resources error:", error);

        res.status(500).json({
            message: "Server error while fetching subject resources",
        });
    }
};


// Get resources by type for a subject
export const getResourcesByType = async (req, res) => {
    try {
        const { subjectId, type } = req.params;

        const subjectExists = await Subject.findById(subjectId);

        if (!subjectExists) {
            return res.status(404).json({
                message: "Subject not found",
            });
        }

        const resources = await Resource.find({
            subject: subjectId,
            type,
            status: "active",
        })
            .populate("subject", "name code branch semester")
            .sort({ title: 1 });

        res.status(200).json({
            resources,
        });
    } catch (error) {
        console.error("Get resources by type error:", error);

        res.status(500).json({
            message: "Server error while fetching resources",
        });
    }
};


// Update a resource
export const updateResource = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            title,
            description,
            type,
            subject,
            fileUrl,
            externalUrl,
            status,
        } = req.body;

        const resource = await Resource.findById(id);

        if (!resource) {
            return res.status(404).json({
                message: "Resource not found",
            });
        }

        if (subject !== undefined) {
            const subjectExists = await Subject.findById(subject);

            if (!subjectExists) {
                return res.status(404).json({
                    message: "Subject not found",
                });
            }

            resource.subject = subject;
        }

        if (title !== undefined) {
            resource.title = title;
        }

        if (description !== undefined) {
            resource.description = description;
        }

        if (type !== undefined) {
            resource.type = type;
        }

        // Replace uploaded file
        if (req.file) {
            deleteUploadedFile(resource.fileUrl);

            resource.fileUrl = `/uploads/${req.file.filename}`;
        }

        // Update external URL only when explicitly provided
        if (externalUrl !== undefined) {
            resource.externalUrl = externalUrl;
        }

        if (fileUrl !== undefined && !req.file) {
            resource.fileUrl = fileUrl;
        }

        if (status !== undefined) {
            resource.status = status;
        }

        await resource.save();

        res.status(200).json({
            message: "Resource updated successfully",
            resource,
        });
    } catch (error) {
        console.error("Update resource error:", error);

        res.status(500).json({
            message: "Server error while updating resource",
        });
    }
};


// Delete a resource
export const deleteResource = async (req, res) => {
    try {
        const { id } = req.params;

        const resource = await Resource.findById(id);

        if (!resource) {
            return res.status(404).json({
                message: "Resource not found",
            });
        }

        // Delete physical uploaded file if one exists
        deleteUploadedFile(resource.fileUrl);

        await resource.deleteOne();

        res.status(200).json({
            message: "Resource deleted successfully",
        });
    } catch (error) {
        console.error("Delete resource error:", error);

        res.status(500).json({
            message: "Server error while deleting resource",
        });
    }
};