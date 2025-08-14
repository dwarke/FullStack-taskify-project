import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { getHTMLTemplate } from './htmlTemplate'; // path to the above function

export const generateDashboardPDF = async (data: any): Promise<string> => {
    const html = getHTMLTemplate(data);
    const exportDir = path.join(__dirname, '../../../exports');
    const filePath = path.join(exportDir, 'dashboard-report.pdf');

    // Ensure folder exists
    if (!fs.existsSync(exportDir)) {
        fs.mkdirSync(exportDir, { recursive: true });
    }

    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });

    await page.pdf({
        path: filePath,
        format: 'A4',
        printBackground: true
    });

    await browser.close();
    return filePath;
};