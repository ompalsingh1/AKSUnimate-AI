import mongoose from "mongoose";

const resourceSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            trim: true,
            default: "",
        },

        type: {
            type: String,
            enum: [
                "notes",
                "pyq",
                "study_material",
                "reference",
                "other",
            ],
            required: true,
        },

        subject: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Subject",
            required: true,
        },

        fileUrl: {
            type: String,
            trim: true,
            default: "",
        },

        externalUrl: {
            type: String,
            trim: true,
            default: "",
        },

        uploadedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        status: {
            type: String,
            enum: ["active", "disabled"],
            default: "active",
        },
    },
    {
        timestamps: true,
    }
);

const Resource = mongoose.model("Resource", resourceSchema);

export default Resource;