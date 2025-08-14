"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getHTMLTemplate = void 0;
const getHTMLTemplate = (data) => {
    return `
<!DOCTYPE html>
<html>
<head>
    <title>Dashboard Report</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        h1 { text-align: center; }
        .summary { margin-bottom: 20px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
        th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
        th { background-color: #f0f0f0; }
    </style>
</head>
<body>
    <h1>Dashboard Report</h1>

    <div class="summary">
        <p><strong>Total Project Managers:</strong> ${data.totalProjectManager}</p>
        <p><strong>Total Users:</strong> ${data.totalUsers}</p>
        <p><strong>Pending Projects:</strong> ${data.pendingProject}</p>
        <p><strong>Completed Projects:</strong> ${data.completeProject}</p>
    </div>

    <h2>Project's Tasks Completion Status</h2>
    <table>
        <thead>
            <tr>
                <th>Project Name</th>
                <th>To Do</th>
                <th>In Progress</th>
                <th>Done</th>
                <th>Completion (%)</th>
            </tr>
        </thead>
        <tbody>
            ${data.projectTaskDone.map((project) => `
                <tr>
                    <td>${project.projectTitle}</td>
                    <td>${project.toDo}</td>
                    <td>${project.inProgress}</td>
                    <td>${project.done}</td>
                    <td>${project.completionPercentage}%</td>
                </tr>
            `).join("")}
        </tbody>
    </table>

    <h2>Filtered Projects</h2>
    <table>
        <thead>
            <tr>
                <th>Project Name</th>
                <th>Manager</th>
                <th>Due Date</th>
                <th>Tasks Count</th>
            </tr>
        </thead>
        <tbody>
            ${data.projects.map((project) => `
                <tr>
                    <td>${project.title}</td>
                    <td>${project.managerName}</td>
                    <td>${new Date(project.dueDate).toLocaleDateString()}</td>
                    <td>${project.tasks.length}</td>
                </tr>
            `).join("")}
        </tbody>
    </table>
</body>
</html>
    `;
};
exports.getHTMLTemplate = getHTMLTemplate;
//# sourceMappingURL=htmlTemplate.js.map