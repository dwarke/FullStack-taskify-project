//  all assign tasks and details

import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import type { Project, task, User } from "../../../types"
const baseUrl = import.meta.env.VITE_BASE_URL;
const token = localStorage.getItem("token");
const parsedToken = token ? JSON.parse(token) : "";

const Task = () => {
  const [taskData, setTaskData] = useState<task[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [users, setUsers] = useState<User[]>([]);

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  useEffect(() => {
    const getTask = async () => {
      try {
        const res = await fetch(`${baseUrl}user/allTasks`, {
          headers: {
            authorization: parsedToken
          },
        });
        const data = await res.json();
        setTaskData(data.data);

      } catch (error) {
        console.error("Fetch tasks failed:", error);
      }
    }
    const getProject = async () => {
      try {
        const res = await fetch(`${baseUrl}user/allProjects`, {
          headers: {
            authorization: parsedToken
          },
        });
        const data = await res.json();
        setProjects(data.data);

      } catch (error) {
        console.error("Fetch tasks failed:", error);
      }
    }
    const fetchUsers = async () => {
      const res = await fetch(`${baseUrl}manager/project/allUsers`, {
        headers: {
          authorization: parsedToken
        },
      });
      const data = await res.json();
      setUsers(data.data);
    };

    getTask()
    fetchUsers()
    getProject()
  }, []);

  return (
    <>
      <div className="container-xxl flex-grow-1 container-p-y">
        <h4 className="fw-bold py-3 mb-4">All Teams</h4>
        {/* <!-- Hoverable Table rows --> */}
        {projects.length > 0 ? (
          projects.map((project) => {
            const projectTask = taskData.filter((task) => task.projectId === project._id);
            return (
              <div className="card mb-4" key={project._id}>
                <h5 className="card-header">{project.title}</h5>
                <div className="table-responsive text-nowrap">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th className="text-center">Task File</th>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Due date</th>
                        <th>Priority</th>
                        <th>Assignee</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody className="table-border-bottom-0">
                      {projectTask.length > 0 ? (
                        projectTask.map((task) => {
                          return (
                        <tr key={task._id}>
                          <td>
                            <ul className="list-unstyled users-list m-0 avatar-group d-flex align-items-center justify-content-center">
                              <li
                                data-bs-toggle="tooltip"
                                data-popup="tooltip-custom"
                                data-bs-placement="top"
                                className="avatar avatar-xs pull-up"
                                title="Lilian Fuller"
                              >
                                <img src={`${baseUrl}images/${task.file}`} alt="Avatar" className="rounded-circle" />
                              </li>
                            </ul>
                          </td>
                          <td> <strong>{task.title}</strong></td>
                          <td>{task.description}</td>
                          <td>{formatDate(task.dueDate)}</td>
                          <td>{task.priority}</td>
                          <td>
                            <ul className="list-unstyled users-list m-0 avatar-group d-flex align-items-center">
                              {task.assignee.map((userId) => {
                                const user = users.find((u) => u._id === userId);
                                return user ? (
                                  <li
                                    key={user._id}
                                    data-bs-toggle="tooltip"
                                    data-popup="tooltip-custom"
                                    data-bs-placement="top"
                                    className="avatar avatar-xs pull-up"
                                    title={user.name}
                                  >
                                    <img src={`${baseUrl}images/${user.profile}`} alt={user.name} className="rounded-circle" />
                                  </li>
                                ) : null;
                              })}
                            </ul>
                          </td>
                          <td><span className="badge bg-label-primary me-1">{task.status}</span></td>
                          <td>
                            <div className="dropdown">
                              <button title="Edit" type="button" className="btn p-0">
                                <Link className="text-secondary" to={`/user/update_task/${task._id}`}>
                                  Edit
                                </Link>
                              </button>
                            </div>
                          </td>
                        </tr>
                     )
                        })
                      ) : (
                        <tr>
                          <td colSpan={8} className="text-center text-muted">No tasks found for this project</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })
        ) : (
          <h2 className="text-center">Not any Tasks</h2>
        )}
      </div>
    </>
  )
}

export default Task