import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import App from "./App.tsx"; 
import Login from './components/Auth/Login.tsx'
import Register from './components/Auth/Register.tsx'
import ForgotPassword from './components/Auth/ForgotPassword.tsx'
import Profile from './components/Auth/Profile.tsx'

import PrivateComponent from './components/Auth/PrivateComponent.tsx'

import Home from './components/ProjectManager/dashboard/Home.tsx'
import AddTask from './components/ProjectManager/task/AddTask.tsx'
import AddProject from './components/ProjectManager/project/AddProject.tsx'
import AllProject from './components/ProjectManager/project/AllProject.tsx'
import AllTask from './components/ProjectManager/task/AllTask.tsx'
import UpdateProject from './components/ProjectManager/project/UpdateProject.tsx'
import UpdateTask from './components/ProjectManager/task/UpdateTask.tsx'
import ProjectHistory from './components/ProjectManager/project/ProjectHistory.tsx'
import TaskHistory from './components/ProjectManager/task/TaskHistory.tsx'
import UpdateTeam from './components/ProjectManager/project/UpdateTeam.tsx'

import ProjectTeam from './components/Users/project/projectTeam.tsx'
import Task from './components/Users/task/Task.tsx'
import TaskComment from './components/Users/task/TaskComment.tsx'
import UpdateUserTask from './components/Users/task/UpdateUserTask.tsx'

const router = createBrowserRouter([
  {
    path: '/manager',
    element: <PrivateComponent allowedRoles={["Project Manager"]} />,
    children: [
      {
        element: <App />,
        children: [
          { index: true, element: <Home /> },
          { path: "add_project", element: <AddProject /> },
          { path: "all_project", element: <AllProject /> },
          { path: "project_history/:id", element: <ProjectHistory /> },
          { path: "update_project/:id", element: <UpdateProject /> },
          { path: "update_teamMembers/:id", element: <UpdateTeam /> },
          { path: "add_task/:id", element: <AddTask /> },
          { path: "all_task", element: <AllTask /> },
          { path: "task_history/:id", element: <TaskHistory /> },
          { path: "update_task/:id", element: <UpdateTask /> },
          { path: "profile", element: <Profile /> },
        ]
      },
    ]
  },
  {
    path: '/user',
    element: <PrivateComponent allowedRoles={["User"]} />,
    children: [
      {
        element: <App />,
        children: [
          { index: true, element: <Home /> },
          { path: "profile", element: <Profile /> },
          { path: "project_team", element: <ProjectTeam /> },
          { path: "task", element: <Task /> },
          { path: "all_task", element: <TaskComment /> },
          { path: "update_task/:id", element: <UpdateUserTask /> }
        ]
      },
    ]
  },
  {
    path: '/admin',
    element: <PrivateComponent allowedRoles={["Admin"]} />,
    children: [
      {
        element: <App />,
        children: [
          { index: true, element: <Home /> },
          { path: "profile", element: <Profile /> },
        ]
      },
    ]
  },
  { path: "/", element: <Login /> },
  { path: "/register", element: <Register /> },
  { path: "/forgot_password", element: <ForgotPassword /> },

  // 👇 fallback for invalid routes
  { path: "*", element: <h1>404 - Page Not Found</h1> },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
