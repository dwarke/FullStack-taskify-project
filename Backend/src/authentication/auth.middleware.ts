import { Request, Response, NextFunction } from 'express';
import { registerModel } from './auth.module';
import { ObjectSchema } from 'joi';
import jwt from 'jsonwebtoken'
import { Server as SocketIOServer, Socket, ExtendedError } from "socket.io";
import { projectModel } from '../projectManager/project/project.module';
const secretKey = "Kaz5rw9hEwnEPP8m";

declare module "socket.io" {
    interface Socket {
        user?: any; // You can type this more specifically (e.g., userId, email, etc.)
    }
}

declare module 'express-serve-static-core' {
    interface Request {
        user: { _id: string, email: string, role: string }
    }
}

export const createToken = (user: { _id: string, email: string, role:string }) => {
    const payload = {
        _id: user._id,
        email: user.email,
        role:user.role
    }
    console.log(payload);
    return jwt.sign(payload, secretKey)
};

export const verifySocketToken = async (socket: Socket, next: (err?: ExtendedError | undefined) => void) => {
    const token = socket.handshake.headers.token; // Get token from handshake
    try {
        if (!token || typeof token !== 'string') {
            console.log("Authentication error: JWT must be provided");
            socket.emit("error", { message: "JWT must be provided" });
            return next(new Error("Authentication error: JWT must be provided"));
        }
        const decoded = jwt.verify(token, secretKey);
        socket.user = decoded; // Attach user data to socket
        console.log("User authenticated:", decoded);
        next();

    } catch (error) {
        console.log(' checkAuth :: error :>> ', error);
        return next(new Error("Authentication error: Invalid token"));
    }
}

export const checkAuthorization = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const token = req.headers['authorization']
        if (!token) {
            console.log('token not found');
            res.json({ msg: "token not found" })
            return
        }
        const decoded = jwt.verify(token, secretKey) as jwt.JwtPayload;
        const user = { _id: String(decoded._id), email: decoded.email, role: decoded.role };
        req.user = user;

        next();

    } catch (error) {
        console.log('checkAuth : error', error)
        res.json({ msg: "checkAuth : error", error })
        throw error
    }
}

export const adminRole = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const data = req.user?._id;
    const roleData = await registerModel.findOne({ _id: data });
    if (!roleData) {
        console.log('data not found');
        return
    }
    if (roleData.role === 'Admin') {
        next()
    } else {
        res.json({ msg: "You are note admin so Don`t view all data" })
        return
    };
};

export const projectManagerRole = async (req: Request, res: Response, next: (err?: ExtendedError) => void): Promise<void> => {
    const data = req.user?._id;
    const roleData = await registerModel.findOne({ _id: data });
    if (!roleData) {
        console.log('data not found');
        return
    }
    if (roleData.role === 'Project Manager') {
        next()
    } else {
        res.json({ msg: "You are note projectManager so Don`t view all data" })
        return
    };
};

export const validateRequest = (schema: ObjectSchema) => {
    return (req: Request, res: Response, next: NextFunction): void => {
        const { error } = schema.validate(req.body, { abortEarly: false });

        if (error) {
            res.status(400).json({
                success: false,
                message: error.details.map(err => err.message).join(', ')
            });
            return;
        }
        next();
    };
};

