import { Request, Response } from "express";
import { createResponse } from "../responseHandler";
import { createToken } from "./auth.middleware";
import { registerModel } from './auth.module';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
const BASE_URL = process.env.BASE_URL

export const register = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, email, password, phone, gender, city, state, DOB, role } = req.body;
        console.log("req.body...", name, email, password);

        const exist = await registerModel.findOne({ email });
        if (exist) {
            createResponse(res, 400, false, "User is Already Exist");
            return;
        };
        const saltRouter = 10;
        const hashPassword = await bcrypt.hash(password, saltRouter);
        const user = new registerModel({ name, email, password: hashPassword, phone, gender, city, state, DOB, role });
        await user.save();
        createResponse(res, 200, true, "Successfully Register", user);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};

export const login = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;
        const data = await registerModel.findOne({ email });
        if (!data) {
            createResponse(res, 400, false, "User are not Exist")
            return;
        };
        const comparePassword = await bcrypt.compare(password, data.password);
        if (!comparePassword) {
            createResponse(res, 400, false, "In valid Password")
            return;
        }
        const userObj = data.toObject();
        const token = createToken({ _id: String(userObj._id), email: userObj.email, role: userObj.role });
        createResponse(res, 200, true, "You are Login", { data, token });
        return;

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message)
        return;
    };
};


export const forgotPassword = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email } = req.body
        const user = await registerModel.findOne({ email });
        if (!user) {
            createResponse(res, 404, false, "User is not Found");
            return
        }
        const resetToken = crypto.randomBytes(32).toString('hex');
        const expiredAt = Date.now() + 36000000;
        user.token = resetToken;
        user.resetToken = String(expiredAt)
        await user.save();
        createResponse(res, 200, true, "Pleas Reset password You are able", { token: resetToken, expiredAt });
        return

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message)
        return
    };
};

export const resetPassword = async (req: Request, res: Response): Promise<void> => {
    const { email, token, newPassword } = req.body;
    console.log(req.body);
    try {
        const user = await registerModel.findOne({
            email, token
        })
        if (!user) {
            createResponse(res, 404, false, "Invalid or expired token");
            return
        }
        const compar = await bcrypt.compare(user.password, newPassword)
        console.log("...compar", compar, typeof compar);

        if (compar === false) {
            const saltRounds = 10;
            user.password = await bcrypt.hash(newPassword, saltRounds);
            console.log(bcrypt.hash(newPassword, saltRounds));
            user.token = undefined;
            user.resetToken = undefined;
            await user.save();
            createResponse(res, 200, true, "password is changed", user);
        };
        createResponse(res, 400, false, "Your old password and New password Both are same");
        return;

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};

export const logout = async (req: Request, res: Response): Promise<void> => {
    try {
        const token = req.header('Authorization')
        const logout = await registerModel.findByIdAndUpdate(
            { _id: req.user?._id },
            { $pull: { token: token } }
        );
        if (!logout) {
            createResponse(res, 404, false, "Invalid or expired token");
            return;
        };
        logout.token = undefined;
        createResponse(res, 200, true, "Logged out successfully", logout);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};

export const profile = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user?._id;
        const { name, email, password, phone, gender, city, state, DOB, role } = req.body;

        const existingUser = await registerModel.findById(userId);
  
        if (!existingUser) {
            createResponse(res, 404, false, "User not found");
            return
        }

        const profile = req.file
            ? req.file.filename
            : existingUser.profile

        const userUpdate = await registerModel.findOneAndUpdate(
            { _id: userId },
            { name, email, password, phone, gender, city, state, DOB, role, profile },
            { new: true }
        );
        createResponse(res, 200, true, "Profile Updated", userUpdate);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};

export const userProfile = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user?._id

        const user = await registerModel.findById(userId);
        if (!user) {
            createResponse(res, 404, false, "User not found");
            return
        }
        createResponse(res, 200, true, "User Profile Data", user);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    }
}
