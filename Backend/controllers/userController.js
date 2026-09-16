import User from "../models/userModel.js";

// Get students
export const getStudents = async (req, res) => {
    try {
        const { branch, semester, status } = req.query;

        const filter = {
            role: "student",
        };

        if (branch) {
            filter.branch = branch;
        }

        if (semester) {
            filter.semester = Number(semester);
        }

        if (status) {
            filter.status = status;
        }

        const students = await User.find(filter)
            .select("-password")
            .populate("branch", "name code")
            .sort({ name: 1 });

        res.status(200).json({
            count: students.length,
            students,
        });
    } catch (error) {
        console.error("Get students error:", error);

        res.status(500).json({
            message: "Server error while fetching students",
        });
    }
};

// Update student account status
export const updateStudentStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!["active", "disabled"].includes(status)) {
            return res.status(400).json({
                message: "Status must be active or disabled",
            });
        }

        const student = await User.findOne({
            _id: id,
            role: "student",
        });

        if (!student) {
            return res.status(404).json({
                message: "Student not found",
            });
        }

        student.status = status;

        await student.save();

        res.status(200).json({
            message: `Student account ${status === "active" ? "enabled" : "disabled"} successfully`,
            student: {
                id: student._id,
                name: student.name,
                email: student.email,
                role: student.role,
                status: student.status,
            },
        });
    } catch (error) {
        console.error("Update student status error:", error);

        res.status(500).json({
            message: "Server error while updating student status",
        });
    }
};