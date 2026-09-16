import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import readline from "readline";
import connectDB from "../config/db.js";
import User from "../models/userModel.js";

dotenv.config();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const askQuestion = (question) => {
    return new Promise((resolve) => {
        rl.question(question, resolve);
    });
};

const createOwner = async () => {
    try {
        await connectDB();

        // Check whether an Owner already exists
        const existingOwner = await User.findOne({ role: "owner" });

        if (existingOwner) {
            console.log("\n❌ An Owner account already exists.");
            console.log(`Email: ${existingOwner.email}`);
            process.exit(1);
        }

        console.log("\n=== AKSUnimate AI — First Owner Setup ===\n");

        const name = await askQuestion("Owner name: ");
        const email = await askQuestion("Owner email: ");
        const password = await askQuestion("Owner password: ");
        const confirmPassword = await askQuestion(
            "Confirm password: "
        );

        // Basic validation
        if (!name.trim() || !email.trim() || !password) {
            console.log("\n❌ Name, email and password are required.");
            process.exit(1);
        }

        if (password.length < 6) {
            console.log(
                "\n❌ Password must be at least 6 characters."
            );
            process.exit(1);
        }

        if (password !== confirmPassword) {
            console.log("\n❌ Passwords do not match.");
            process.exit(1);
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Check whether email already exists
        const existingUser = await User.findOne({
            email: normalizedEmail,
        });

        if (existingUser) {
            console.log(
                "\n❌ A user with this email already exists."
            );
            process.exit(1);
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create Owner
        const owner = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role: "owner",
            status: "active",
        });

        console.log("\n✅ Owner account created successfully!");
        console.log(`Name: ${owner.name}`);
        console.log(`Email: ${owner.email}`);
        console.log(`Role: ${owner.role}`);

    } catch (error) {
        console.error("\n❌ Owner creation failed:");
        console.error(error.message);
    } finally {
        rl.close();
        await mongoose.connection.close();
        process.exit();
    }
};

createOwner();