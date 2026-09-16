import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import { logActivity } from "../utils/activityLogger.js";

// Get all coordinators
export const getCoordinators = async (req, res) => {
  try {
    const { status } = req.query;

    const filter = {
      role: "admin",
    };

    if (status) {
      filter.status = status;
    }

    const coordinators = await User.find(filter)
      .select("-password")
      .sort({ name: 1 });

    res.status(200).json({
      count: coordinators.length,
      coordinators,
    });
  } catch (error) {
    console.error("Get coordinators error:", error);

    res.status(500).json({
      message: "Server error while fetching coordinators",
    });
  }
};

// Promote a student to coordinator
export const promoteStudentToCoordinator = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await User.findOne({
      _id: id,
      role: "student",
    });

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    if (student.status === "disabled") {
      return res.status(400).json({
        message: "Disabled student cannot be promoted",
      });
    }

    student.role = "admin";

    await student.save();

    await logActivity({
      actor: req.user._id,
      action: "PROMOTE_STUDENT",
      entityType: "User",
      entityId: student._id,
      description: `Promoted ${student.name} to Coordinator`,
    });

    res.status(200).json({
      message: "Student promoted to Coordinator successfully",
      coordinator: {
        id: student._id,
        name: student.name,
        email: student.email,
        role: student.role,
        status: student.status,
      },
    });
  } catch (error) {
    console.error("Promote student error:", error);

    res.status(500).json({
      message: "Server error while promoting student",
    });
  }
};

// Demote a coordinator to student
export const demoteCoordinatorToStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const coordinator = await User.findOne({
      _id: id,
      role: "admin",
    });

    if (!coordinator) {
      return res.status(404).json({
        message: "Coordinator not found",
      });
    }

    coordinator.role = "student";

    await coordinator.save();

    await logActivity({
      actor: req.user._id,
      action: "DEMOTE_COORDINATOR",
      entityType: "User",
      entityId: coordinator._id,
      description: `Demoted ${coordinator.name} to Student`,
    });

    res.status(200).json({
      message: "Coordinator demoted to Student successfully",
      student: {
        id: coordinator._id,
        name: coordinator.name,
        email: coordinator.email,
        role: coordinator.role,
        status: coordinator.status,
      },
    });
  } catch (error) {
    console.error("Demote coordinator error:", error);

    res.status(500).json({
      message: "Server error while demoting coordinator",
    });
  }
};

// Create a new coordinator
export const createCoordinator = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingUser) {
      return res.status(409).json({
        message: "User with this email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const coordinator = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: "admin",
      status: "active",
    });

    await logActivity({
      actor: req.user._id,
      action: "CREATE_COORDINATOR",
      entityType: "User",
      entityId: coordinator._id,
      description: `Created Coordinator account for ${coordinator.name}`,
    });

    res.status(201).json({
      message: "Coordinator created successfully",
      coordinator: {
        id: coordinator._id,
        name: coordinator.name,
        email: coordinator.email,
        role: coordinator.role,
        status: coordinator.status,
      },
    });
  } catch (error) {
    console.error("Create coordinator error:", error);

    res.status(500).json({
      message: "Server error while creating coordinator",
    });
  }
};
