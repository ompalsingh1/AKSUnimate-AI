import PlatformSettings from "../models/platformSettingsModel.js";

// Get public platform configuration
export const getPublicConfig = async (req, res) => {
    try {
        const settings = await PlatformSettings.findOne();

        res.status(200).json({
            platformName:
                settings?.platformName || "AKSUnimate AI",

            platformDescription:
                settings?.platformDescription ||
                "Intelligent University Learning Assistant",
        });
    } catch (error) {
        console.error("Get public config error:", error);

        res.status(500).json({
            message:
                "Server error while fetching platform configuration",
        });
    }
};