import Branch from "../models/branchModel.js";

// Create a new branch
export const createBranch = async (req, res) => {
    try {
        const { name, code, description } = req.body;

        if (!name || !code) {
            return res.status(400).json({
                message: "Branch name and code are required",
            });
        }

        const existingBranch = await Branch.findOne({
            $or: [
                { name: name.trim() },
                { code: code.trim().toUpperCase() },
            ],
        });

        if (existingBranch) {
            return res.status(409).json({
                message: "Branch with this name or code already exists",
            });
        }

        const branch = await Branch.create({
            name,
            code,
            description,
        });

        res.status(201).json({
            message: "Branch created successfully",
            branch,
        });
    } catch (error) {
        console.error("Create branch error:", error);

        res.status(500).json({
            message: "Server error while creating branch",
        });
    }
};


// Get all branches
export const getBranches = async (req, res) => {
    try {
        const branches = await Branch.find().sort({ name: 1 });

        res.status(200).json({
            branches,
        });
    } catch (error) {
        console.error("Get branches error:", error);

        res.status(500).json({
            message: "Server error while fetching branches",
        });
    }
};


// Get active branches for students
export const getActiveBranches = async (req, res) => {
    try {
        const branches = await Branch.find({
            status: "active",
        }).sort({ name: 1 });

        res.status(200).json({
            branches,
        });
    } catch (error) {
        console.error("Get active branches error:", error);

        res.status(500).json({
            message: "Server error while fetching branches",
        });
    }
};


// Update a branch
export const updateBranch = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, code, description, status } = req.body;

        const branch = await Branch.findById(id);

        if (!branch) {
            return res.status(404).json({
                message: "Branch not found",
            });
        }

        if (name !== undefined) {
            branch.name = name;
        }

        if (code !== undefined) {
            branch.code = code;
        }

        if (description !== undefined) {
            branch.description = description;
        }

        if (status !== undefined) {
            branch.status = status;
        }

        await branch.save();

        res.status(200).json({
            message: "Branch updated successfully",
            branch,
        });
    } catch (error) {
        console.error("Update branch error:", error);

        res.status(500).json({
            message: "Server error while updating branch",
        });
    }
};


// Delete a branch
export const deleteBranch = async (req, res) => {
    try {
        const { id } = req.params;

        const branch = await Branch.findById(id);

        if (!branch) {
            return res.status(404).json({
                message: "Branch not found",
            });
        }

        await branch.deleteOne();

        res.status(200).json({
            message: "Branch deleted successfully",
        });
    } catch (error) {
        console.error("Delete branch error:", error);

        res.status(500).json({
            message: "Server error while deleting branch",
        });
    }
};