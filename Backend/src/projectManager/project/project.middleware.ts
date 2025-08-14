import {Request,Response,NextFunction} from 'express'
import multer from 'multer';
import fs from 'fs'
import path from 'path';
import nodemailer from 'nodemailer'
const uploadDir = '../../../uploads'; 
import {registerModel} from '../../authentication/auth.module'

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage  = multer.diskStorage({
    destination: function(req:Request,file,cb){
        cb(null,uploadDir)
    },
    filename: function (req:Request,file,cb){
        return cb(null,`${file.originalname}`);
    }
});
export const upload = multer({ storage: storage });

export const managerRole = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const data = req.user?._id;
    const roleData = await registerModel.findOne({ _id: data });
    
    if (!roleData) {
        console.log('data not found');
        return;
    };

    if (roleData.role === 'Admin' || 'Project Manager') {
        next();
    } else {
        res.json({ msg: "You are note admin or vendor so Don`t view all data" });
        return;
    };
};

export const sendMailToTeam = async (emails: string[], subject: string, text: string) => {
    const transporter = nodemailer.createTransport({
        service: "Gmail", // or use another SMTP provider
        auth: {
            user: process.env.MAIL_USER,
            pass: process.env.MAIL_PASS,
        },
    });

    await transporter.sendMail({
        from: process.env.MAIL_USER,
        to: emails,
        subject,
        text,
    });
};
