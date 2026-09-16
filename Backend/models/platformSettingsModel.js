import mongoose from "mongoose";

const platformSettingsSchema = new mongoose.Schema(
    {
        platformName: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 100,
        },

        platformDescription: {
            type: String,
            trim: true,
            maxlength: 500,
            default: "",
        },

        maintenanceMode: {
            type: Boolean,
            default: false,
        },

        updatedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

const PlatformSettings = mongoose.model(
    "PlatformSettings",
    platformSettingsSchema
);

export default PlatformSettings;