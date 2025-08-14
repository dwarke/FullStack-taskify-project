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
exports.generateDashboardPDF = void 0;
const puppeteer_1 = __importDefault(require("puppeteer"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const htmlTemplate_1 = require("./htmlTemplate");
const generateDashboardPDF = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const html = (0, htmlTemplate_1.getHTMLTemplate)(data);
    const exportDir = path_1.default.join(__dirname, '../../../exports');
    const filePath = path_1.default.join(exportDir, 'dashboard-report.pdf');
    if (!fs_1.default.existsSync(exportDir)) {
        fs_1.default.mkdirSync(exportDir, { recursive: true });
    }
    const browser = yield puppeteer_1.default.launch();
    const page = yield browser.newPage();
    yield page.setContent(html, { waitUntil: 'networkidle0' });
    yield page.pdf({
        path: filePath,
        format: 'A4',
        printBackground: true
    });
    yield browser.close();
    return filePath;
});
exports.generateDashboardPDF = generateDashboardPDF;
//# sourceMappingURL=dashboard.pdf.js.map