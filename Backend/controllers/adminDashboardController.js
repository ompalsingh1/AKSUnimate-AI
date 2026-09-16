import User from "../models/userModel.js";
import Branch from "../models/branchModel.js";
import Subject from "../models/subjectModel.js";
import Resource from "../models/resourceModel.js";
import Notice from "../models/noticeModel.js";
import ActivityLog from "../models/activityLogModel.js";

// Get Super Admin dashboard statistics
export const getAdminDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalStudents,
      totalCoordinators,
      activeUsers,
      disabledUsers,
      totalBranches,
      activeBranches,
      totalSubjects,
      activeSubjects,
      totalResources,
      activeResources,
      totalNotices,
      publishedNotices,
      recentActivity,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "student" }),
      User.countDocuments({ role: "admin" }),
      User.countDocuments({ status: "active" }),
      User.countDocuments({ status: "disabled" }),
      Branch.countDocuments(),
      Branch.countDocuments({ status: "active" }),
      Subject.countDocuments(),
      Subject.countDocuments({ status: "active" }),
      Resource.countDocuments(),
      Resource.countDocuments({ status: "active" }),
      Notice.countDocuments(),
      Notice.countDocuments({ status: "published" }),
      ActivityLog.find()
        .populate("actor", "name email role")
        .sort({ createdAt: -1 })
        .limit(5),
    ]);

    res.status(200).json({
      statistics: {
        users: {
          total: totalUsers,
          students: totalStudents,
          coordinators: totalCoordinators,
          active: activeUsers,
          disabled: disabledUsers,
        },

        branches: {
          total: totalBranches,
          active: activeBranches,
        },

        subjects: {
          total: totalSubjects,
          active: activeSubjects,
        },

        resources: {
          total: totalResources,
          active: activeResources,
        },

        notices: {
          total: totalNotices,
          published: publishedNotices,
        },
      },
      recentActivity,
    });
  } catch (error) {
    console.error("Get admin dashboard statistics error:", error);

    res.status(500).json({
      message: "Server error while fetching dashboard statistics",
    });
  }
};
