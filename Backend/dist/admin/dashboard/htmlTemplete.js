"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateDashboardHTML = void 0;
const generateDashboardHTML = (data) => {
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Dashboard Report</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 40px; }
                h1 { text-align: center; color: #2c3e50; }
                h2 { color: #34495e; }
                .section { margin-top: 20px; }
                .project { border-bottom: 1px solid #ccc; margin-bottom: 15px; padding-bottom: 10px; }
                .task { margin-left: 20px; font-size: 14px; color: #555; }
            </style>
        </head>
        <body>
            <h1>Dashboard Report</h1>

            <div class="section">
                <h2>Summary</h2>
                <p>Total Project Managers: ${data.totalProjectManager}</p>
                <p>Total Users: ${data.totalUsers}</p>
                <p>Pending Projects: ${data.pendingProject}</p>
                <p>Completed Projects: ${data.completeProject}</p>
            </div>

            <div class="section">
                <h2>Project Task Summary</h2>
                ${data.projectTaskDone.map((item) => `
                    <div class="project">
                        <strong>${item.projectTitle}</strong><br>
                        To Do: ${item.toDo}, In Progress: ${item.inProgress}, Done: ${item.done}
                    </div>
                `).join('')}
            </div>

            <div class="section">
                <h2>Filtered Projects and Tasks</h2>
                ${data.projects.map((proj, index) => `
                    <div class="project">
                        <strong>${index + 1}) ${proj.title}</strong><br>
                        <em>Manager:</em> ${proj.projectManager}<br>
                        ${proj.tasks.map((task) => `
                            <div class="task">
                                - ${task.title} (${task.priority}) - Due: ${new Date(task.dueDate).toLocaleDateString()}
                            </div>
                        `).join('')}
                    </div>
                `).join('')}
            </div>
        </body>
        </html>
    `;
};
exports.generateDashboardHTML = generateDashboardHTML;
//# sourceMappingURL=htmlTemplete.js.map