"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendMailToTeam = exports.managerRole = exports.upload = void 0;
const multer_1 = __importDefault(require("multer"));
const fs_1 = __importDefault(require("fs"));
const nodemailer_1 = __importDefault(require("nodemailer"));
const uploadDir = '../../../uploads';
const auth_module_1 = require("../../authentication/auth.module");
if (!fs_1.default.existsSync(uploadDir)) {
    fs_1.default.mkdirSync(uploadDir, { recursive: true });
}
const storage = multer_1.default.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        return cb(null, `${file.originalname}`);
    }
});
exports.upload = (0, multer_1.default)({ storage: storage });
const managerRole = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const data = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
    const roleData = yield auth_module_1.registerModel.findOne({ _id: data });
    if (!roleData) {
        console.log('data not found');
        return;
    }
    ;
    if (roleData.role === 'Admin' || 'Project Manager') {
        next();
    }
    else {
        res.json({ msg: "You are note admin or vendor so Don`t view all data" });
        return;
    }
    ;
});
exports.managerRole = managerRole;
const sendMailToTeam = (emails, subject, text) => __awaiter(void 0, void 0, void 0, function* () {
    const transporter = nodemailer_1.default.createTransport({
        service: "Gmail",
        auth: {
            user: process.env.MAIL_USER,
            pass: process.env.MAIL_PASS,
        },
    });
    yield transporter.sendMail({
        from: process.env.MAIL_USER,
        to: emails,
        subject,
        text,
    });
});
exports.sendMailToTeam = sendMailToTeam;
//# sourceMappingURL=project.middleware.js.map