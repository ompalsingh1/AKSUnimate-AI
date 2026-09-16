import PlatformSettings from "../models/platformSettingsModel.js";
import { logActivity } from "../utils/activityLogger.js";

// Get platform settings — Owner only
export const getPlatformSettings = async (req, res) => {
  try {
    let settings = await PlatformSettings.findOne();

    if (!settings) {
      settings = await PlatformSettings.create({
        platformName: "AKSUnimate AI",
        platformDescription: "Intelligent University Learning Assistant",
        maintenanceMode: false,
        updatedBy: req.user._id,
      });
    }

    res.status(200).json({
      settings,
    });
  } catch (error) {
    console.error("Get platform settings error:", error);

    res.status(500).json({
      message: "Server error while fetching platform settings",
    });
  }
};

// Update platform settings — Owner only
export const updatePlatformSettings = async (req, res) => {
  try {
    const { platformName, platformDescription, maintenanceMode } = req.body;

    let settings = await PlatformSettings.findOne();

    if (!settings) {
      settings = new PlatformSettings({
        platformName: platformName || "AKSUnimate AI",
        platformDescription:
          platformDescription || "Intelligent University Learning Assistant",
        maintenanceMode:
          maintenanceMode !== undefined ? maintenanceMode : false,
        updatedBy: req.user._id,
      });
    } else {
      if (platformName !== undefined) {
        settings.platformName = platformName;
      }

      if (platformDescription !== undefined) {
        settings.platformDescription = platformDescription;
      }

      if (maintenanceMode !== undefined) {
        settings.maintenanceMode = maintenanceMode;
      }

      settings.updatedBy = req.user._id;
    }

    await settings.save();

    await logActivity({
      actor: req.user._id,
      action: "UPDATE_PLATFORM_SETTINGS",
      entityType: "PlatformSettings",
      entityId: settings._id,
      description: "Updated platform settings",
      metadata: {
        platformName: settings.platformName,
        maintenanceMode: settings.maintenanceMode,
      },
    });

    res.status(200).json({
      message: "Platform settings updated successfully",
      settings,
    });
  } catch (error) {
    console.error("Update platform settings error:", error);

    res.status(500).json({
      message: "Server error while updating platform settings",
    });
  }
};
