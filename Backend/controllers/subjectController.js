import Subject from "../models/subjectModel.js";
import Branch from "../models/branchModel.js";

// Create a subject
export const createSubject = async (req, res) => {
    try {
        const {
            name,
            code,
            branch,
            semester,
            description,
        } = req.body;

        if (!name || !code || !branch || !semester) {
            return res.status(400).json({
                message: "Name, code, branch and semester are required",
            });
        }

        const branchExists = await Branch.findById(branch);

        if (!branchExists) {
            return res.status(404).json({
                message: "Branch not found",
            });
        }

        const existingSubject = await Subject.findOne({
            branch,
            semester,
            code: code.trim().toUpperCase(),
        });

        if (existingSubject) {
            return res.status(409).json({
                message: "Subject with this code already exists for this branch and semester",
            });
        }

        const subject = await Subject.create({
            name,
            code,
            branch,
            semester,
            description,
        });

        res.status(201).json({
            message: "Subject created successfully",
            subject,
        });
    } catch (error) {
        console.error("Create subject error:", error);

        res.status(500).json({
            message: "Server error while creating subject",
        });
    }
};


// Get all subjects
export const getSubjects = async (req, res) => {
    try {
        const subjects = await Subject.find()
            .populate("branch", "name code")
            .sort({ semester: 1, name: 1 });

        res.status(200).json({
            subjects,
        });
    } catch (error) {
        console.error("Get subjects error:", error);

        res.status(500).json({
            message: "Server error while fetching subjects",
        });
    }
};


// Get subjects by branch and semester
export const getSubjectsByBranchAndSemester = async (req, res) => {
    try {
        const { branchId, semester } = req.params;

        const subjects = await Subject.find({
            branch: branchId,
            semester: Number(semester),
            status: "active",
        })
            .populate("branch", "name code")
            .sort({ name: 1 });

        res.status(200).json({
            subjects,
        });
    } catch (error) {
        console.error("Get subjects by branch error:", error);

        res.status(500).json({
            message: "Server error while fetching subjects",
        });
    }
};


// Update a subject
export const updateSubject = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            name,
            code,
            branch,
            semester,
            description,
            status,
        } = req.body;

        const subject = await Subject.findById(id);

        if (!subject) {
            return res.status(404).json({
                message: "Subject not found",
            });
        }

        if (branch !== undefined) {
            const branchExists = await Branch.findById(branch);

            if (!branchExists) {
                return res.status(404).json({
                    message: "Branch not found",
                });
            }

            subject.branch = branch;
        }

        if (name !== undefined) {
            subject.name = name;
        }

        if (code !== undefined) {
            subject.code = code;
        }

        if (semester !== undefined) {
            subject.semester = semester;
        }

        if (description !== undefined) {
            subject.description = description;
        }

        if (status !== undefined) {
            subject.status = status;
        }

        await subject.save();

        res.status(200).json({
            message: "Subject updated successfully",
            subject,
        });
    } catch (error) {
        console.error("Update subject error:", error);

        res.status(500).json({
            message: "Server error while updating subject",
        });
    }
};


// Delete a subject
export const deleteSubject = async (req, res) => {
    try {
        const { id } = req.params;

        const subject = await Subject.findById(id);

        if (!subject) {
            return res.status(404).json({
                message: "Subject not found",
            });
        }

        await subject.deleteOne();

        res.status(200).json({
            message: "Subject deleted successfully",
        });
    } catch (error) {
        console.error("Delete subject error:", error);

        res.status(500).json({
            message: "Server error while deleting subject",
        });
    }
};