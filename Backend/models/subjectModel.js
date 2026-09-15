import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        code: {
            type: String,
            required: true,
            trim: true,
            uppercase: true,
        },

        branch: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Branch",
            required: true,
        },

        semester: {
            type: Number,
            required: true,
            min: 1,
            max: 10,
        },

        description: {
            type: String,
            trim: true,
            default: "",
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

subjectSchema.index(
    { branch: 1, semester: 1, code: 1 },
    { unique: true }
);

const Subject = mongoose.model("Subject", subjectSchema);

export default Subject;