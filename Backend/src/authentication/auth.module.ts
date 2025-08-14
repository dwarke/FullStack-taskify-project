import { Schema, model } from "mongoose";
import { register } from "./auth.interface";

const registerSchema = new Schema({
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
        // required: true,
        // unique: true,
        validate: {
            validator: (num: string) => /^[0-9]{10}$/.test(num.trim()),
            message: (props: { value: string }) => `${props.value} is not a valid mobile number! Please must be exactly 10 digits`,
        },
    },
    profile: {
        type: String,
        default: 'http://localhost:7000/images/user-image.webp'
    },
    gender: {
        type: String,
        // required: true,
        enum: ['male', 'female', 'non-binary'],
    },
    DOB: {
        type: String,
        // required: true,
    },
    city: {
        type: String,
        // required: true,
    },
    state: {
        type: String,
        // required: true,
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

export const registerModel = model<register>('usersRegister', registerSchema);
