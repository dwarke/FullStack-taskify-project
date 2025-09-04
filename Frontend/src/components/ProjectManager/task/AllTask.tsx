import { useEffect, useState } from "react"
import { Link } from "react-router-dom";
import { FaHistory } from "react-icons/fa";
import type { task } from "../../../types";
const baseUrl = import.meta.env.VITE_BASE_URL;

type Project = {
  _id: string;
  title: string;
};

type User = {
  _id: string;
  name: string;
  profile: string;
};

const AllTask = () => {

  const [tasks, setTasks] = useState<task[]>([])
  const [projects, setProjects] = useState<Project[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const token = localStorage.getItem("token");
  const parsedToken = token ? JSON.parse(token) : "";

  useEffect(() => {
    const fetchProjects = async () => {
      const res = await fetch(`${baseUrl}manager/project/allProject`, {
        headers: {
          authorization: parsedToken
        },
      });
      const data = await res.json();
      setProjects(data.data);
    };

    const fetchUsers = async () => {
      const res = await fetch(`${baseUrl}manager/project/allUsers`, {
        headers: {
          authorization: parsedToken
        },
      });
      const data = await res.json();
      setUsers(data.data);
    };

    fetchProjects();
    fetchUsers();
    allTasks();
  }, [parsedToken]);

  const allTasks = async () => {
    const taskData = await fetch(`${baseUrl}manager/task/allTask`, {
      headers: {
        authorization: parsedToken
      },
    })
    const task = await taskData.json()
    setTasks(task.data)
  }
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const DeleteTask = async (id: string) => {
    const task = await fetch(`${baseUrl}manager/task/deleteTask/${id}`, {
      method: "delete",
      headers: {
        authorization: parsedToken
      },
    })
    const data = await task.json()
    if (data.success === true) {
      allTasks()
    }
    else {
      console.error("error-------", data.message);
    }
  }

  return (
    <>
      <div className="container-xxl flex-grow-1 container-p-y">
        <h4 className="fw-bold py-3 mb-4">Project Tasks</h4>
        {/* <!-- Hoverable Table rows --> */}
        {projects.length > 0 ? (
          projects.map((project) => {
            const projectTask = tasks.filter((task) => task.projectId === project._id);
            return (
              <div className="card mb-4" key={project._id} >
                <h5 className="card-header">{project.title}</h5>
                <div className="table-responsive text-nowrap">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Task Name</th>
                        <th>Assignee</th>
                        <th>Description</th>
                        <th>Due date</th>
                        <th>Priority</th>
                        <th>Task File</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody className="table-border-bottom-0">
                      {projectTask.length > 0 ? (
                        projectTask.map((task) => {
                          return (
                            <tr key={task._id}>
                              <td><i className="fab fa-angular fa-lg text-danger me-3"></i> <strong>{task.title}</strong></td>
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
                              <td>{task.description}</td>
                              <td>{formatDate(task.dueDate)}</td>
                              <td>{task.priority}</td>
                              <td>{task.file.length > 0
                                ? task.file.map((file, index) => {
                                  return (
                                    <div key={index}>{JSON.stringify(file)}</div>
                                  )
                                })
                                : "No files selected"}</td>
                              <td><span className="badge bg-label-primary me-1">{task.status}</span></td>
                              <td>
                                <div className="dropdown">
                                  <button title="Edit" type="button" className="btn p-0">
                                    <Link to={'/manager/update_task/' + task._id}>
                                      <i className="bx bx-edit-alt me-1 text-secondary"></i>
                                    </Link>
                                  </button>
                                  <button type="button" title="Delete" onClick={() => task._id && DeleteTask(task._id)} className="btn p-0 " >
                                    <i className="bx bx-trash me-1 "></i>
                                  </button>
                                  <button type="button" className="btn p-0 " >
                                    <Link title="History" to={`task_history/${task._id}`}>
                                      <FaHistory className="me-1 text-secondary" />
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
          <h2 className="text-center">Not any Tasks</h2>)
        }

      </div>
      {/* <!--/ Hoverable Table rows --> */}
    </>
  )
}

export default AllTask