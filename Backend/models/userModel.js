import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
            trim:true
        },
        email:{
            type:String,
            required:true,
            unique:true,
            lowercase:true,
            trim:true
        },
        password:{
            type:String,
            required:true,
            minlength:6
        },
        role:{
            type:String,
            enum:["student","admin","owner"],
            default:"student",
        },
        branch: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Branch",
            default: null,
        },
        semester: {
            type: Number,
            min: 1,
            max: 10,
            default: null,
        },
        status: {
            type: String,
            enum: ["active", "disabled"],
            default: "active",
        },

    },
    {
        timestamps:true
    }

);

const User = mongoose.model("User",userSchema);

export default User;