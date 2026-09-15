import mongoose from "mongoose";

const noticeSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        content: {
            type: String,
            required: true,
            trim: true,
        },

        audience: {
            type: String,
            enum: ["all", "students", "coordinators"],
            default: "all",
        },

        status: {
            type: String,
            enum: ["published", "draft", "archived"],
            default: "published",
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

const Notice = mongoose.model("Notice", noticeSchema);

export default Notice;