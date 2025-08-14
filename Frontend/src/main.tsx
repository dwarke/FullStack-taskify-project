import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './components/ProjectManager/dashboard/Home.tsx'
import Login from './components/Auth/Login.tsx'
import Register from './components/Auth/Register.tsx'
import ForgotPassword from './components/Auth/ForgotPassword.tsx'
import PrivateComponent from './components/Auth/PrivateComponent.tsx'
import AddTask from './components/ProjectManager/task/AddTask.tsx'
import AddProject from './components/ProjectManager/project/AddProject.tsx'
import AllProject from './components/ProjectManager/project/AllProject.tsx'
import AllTask from './components/ProjectManager/task/AllTask.tsx'
import Profile from './components/Auth/Profile.tsx'
import UpdateProject from './components/ProjectManager/project/UpdateProject.tsx'
import UpdateTask from './components/ProjectManager/task/UpdateTask.tsx'
import ProjectHistory from './components/ProjectManager/project/ProjectHistory.tsx'
import TaskHistory from './components/ProjectManager/task/TaskHistory.tsx'
import UpdateTeam from './components/ProjectManager/project/UpdateTeam.tsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        element: <PrivateComponent />,
        children: [
          { path: "/", element: <Home /> },
          { path: "/add_project", element: <AddProject /> },
          { path: "/all_project", element: <AllProject /> },
          { path: "/project_history/:id", element: <ProjectHistory /> },
          { path: "/update_project/:id", element: <UpdateProject /> },
          { path: "/Update_TeamMembers/:id", element: <UpdateTeam /> },
          { path: "/add_task/:id", element: <AddTask /> },
          { path: "/all_task", element: <AllTask /> },
          { path: "/task_history/:id", element: <TaskHistory /> },
          { path: "/update_task/:id", element: <UpdateTask /> },
          { path: "/profile", element: <Profile /> },
        ]
      },
    ]
  },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  { path: "/forgot_password", element: <ForgotPassword /> },
])


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
