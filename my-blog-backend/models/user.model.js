const mongoose = require("mongoose")

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            trim: true,

        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,

        },
        bio: {
            type: String,
            default: "",
        },
        gender: {
            type: String,
            enum: ["Male", "Female", "Other", ""],
            default: "",
        },
        dateOfBirth: {
            type: Date,
            default: null,
        },

        password: {
            type: String,
            required: true,
        },
        dp: {
            type: String,
            default: null,
        },
    },
    { timestamps: true }

);
module.exports = mongoose.model("User", userSchema)