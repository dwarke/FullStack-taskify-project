import nodemailer from 'nodemailer'

export const sendTaskAssignmentMail = async (email: string, name: string, taskTitle: string, dueDate: Date) => {
    const transporter = nodemailer.createTransport({
        service: "Gmail",
        auth: {
            user: process.env.MAIL_USER,
            pass: process.env.MAIL_PASS,
        },
    });

    const mailOptions = {
        from: process.env.MAIL_USER,
        to: email,
        subject: "New Task Assigned to You",
        text: `Hi ${name},\n\nYou have been assigned a new task: "${taskTitle}".\nDue Date: ${dueDate.toDateString()}.\n\nPlease check your dashboard for more details.`,
    };

    await transporter.sendMail(mailOptions);
};