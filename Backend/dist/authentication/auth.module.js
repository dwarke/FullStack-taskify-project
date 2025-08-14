"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerModel = void 0;
const mongoose_1 = require("mongoose");
const registerSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        validate: {
            validator: (num) => /^[0-9]{10}$/.test(num.trim()),
            message: (props) => `${props.value} is not a valid mobile number! Please must be exactly 10 digits`,
        },
    },
    profile: {
        type: String,
        default: 'http://localhost:7000/images/user-image.webp'
    },
    gender: {
        type: String,
        enum: ['male', 'female', 'non-binary'],
    },
    DOB: {
        type: String,
    },
    city: {
        type: String,
    },
    state: {
        type: String,
    },
    role: {
        type: String,
        enum: ['Admin', 'User', 'Project Manager'],
        required: true
    },
    token: {
        type: String,
    },
    resetToken: {
        type: String,
    },
}, { timestamps: true, versionKey: false });
exports.registerModel = (0, mongoose_1.model)('usersRegister', registerSchema);
//# sourceMappingURL=auth.module.js.map