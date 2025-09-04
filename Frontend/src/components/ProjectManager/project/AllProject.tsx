import { useEffect, useState } from "react"
import { FaTasks } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import type { team, Project } from "../../../types";
import { Link } from "react-router-dom";
const baseUrl = import.meta.env.VITE_BASE_URL;

const AllProject = () => {
  const [project, setProject] = useState<Project[]>([]);
  const [team, setTeam] = useState<team[]>([])
  const token = localStorage.getItem("token");
  const parsedToken = token ? JSON.parse(token) : "";

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  useEffect(() => {
    const teams = async () => {
      const res = await fetch(`${baseUrl}manager/project/allTeams`, {
        headers: {
          authorization: parsedToken
        },
      })
      const data = await res.json()
      setTeam(data.data)
    }
    projects()
    teams()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const projects = async () => {
    const res = await fetch(`${baseUrl}manager/project/allProject`, {
      headers: {
        authorization: parsedToken
      },
    })
    const data = await res.json()
    setProject(data.data)
  }
  const ProjectDelete = async (id: string) => {
    try {
      const project = await fetch(`${baseUrl}manager/project/deleteProject/${id}`, {
        method: "DELETE",
        headers: {
          authorization: parsedToken,
        },
      })
      const data = await project.json()
      if (data.success === true) {
        projects()
      } else {
        console.error("error-------", data.message);
      }
    } catch (error) {
      console.error("Error submitting task:", error);
    }
  }

  return (
    <>
      <div className="container-xxl flex-grow-1 container-p-y">
        <h4 className="fw-bold py-3 mb-4">All Project </h4>
        {/* <!-- Hoverable Table rows --> */}
        <div className="card">
          <h5 className="card-header">Hoverable rows</h5>
          <div className="table-responsive text-nowrap">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Add Task</th>
                  <th>Project</th>
                  <th>Description</th>
                  <th>Due Date</th>
                  <th>File</th>
                  <th>Status</th>
                  <th>Actions</th>
                  <th>Users</th>
                </tr>
              </thead>

              {project.length > 0 ? (
                project.map((project) => (
                  <tbody key={project._id} className="table-border-bottom-0">
                    <tr>
                      <td className="text-center">
                        <button title="Add Task" type="button" className="btn p-0" >
                          <Link to={`/manager/add_task/${project._id}`}>
                            <FaTasks className="me-1 text-secondary" />
                          </Link>
                        </button>
                      </td>
                      <td><i className="fab fa-angular fa-lg text-danger me-3"></i> <strong>{project.title}</strong></td>
                      <td>{project.description}</td>
                      <td>{formatDate(project.dueDate)}</td>
                      <td> {project.file.length > 0
                        ? project.file.map((file, index) => {
                          return (
                            <div key={index}>{JSON.stringify(file)}</div>
                          )
                        })
                        : "No files selected"}</td>
                      <td><span className="badge bg-label-primary me-1">{project.status}</span></td>
                      <td>
                        <div className="dropdown">
                          <button type="button" className="btn p-0 " >
                            <Link title="Edit" to={`/manager/update_project/${project._id}`}>
                              <i className="bx bx-edit-alt me-1 text-secondary"></i>
                            </Link>
                          </button>
                          <button type="button" title="Delete" onClick={() => project._id && ProjectDelete(project._id)} className="btn p-0 " >
                            <i className="bx bx-trash me-1"></i>
                          </button>
                          <button type="button" className="btn p-0 " >
                            <Link title="History" to={`/manager/project_history/${project._id}`}>
                              <FaHistory className="me-1 text-secondary" />
                            </Link>
                          </button>
                        </div>
                      </td>
                      <td>
                        <ul className="list-unstyled users-list m-0 avatar-group d-flex align-items-center">
                          {team
                            .filter((t) => t.projectId === project._id)
                            .flatMap((t) => t.teamMembers)
                            .map((t) => (
                              <li
                                key={t.id}
                                data-bs-toggle="tooltip"
                                data-popup="tooltip-custom"
                                data-bs-placement="top"
                                className="avatar avatar-xs pull-up"
                                title={t.name}
                              >
                                <img
                                  src={`${baseUrl}images/${t.profile}`}
                                  alt={t.name}
                                  className="rounded-circle"
                                />
                              </li>
                            ))}
                        <div className="dropdown">
                          <button type="button" className="btn p-0 " >
                            <Link title="Edit" to={`/manager/update_teamMembers/${project._id}`}>
                              <i className="bx bx-edit-alt me-1 text-secondary"></i>
                            </Link>
                          </button>
                        </div>
                        </ul>
                      </td>
                    </tr>
                  </tbody>
                ))) : (
                <tbody>
                  <tr>
                    <td colSpan={8} className="text-center text-muted">You are not Project Manager</td>
                  </tr>
                </tbody>
              )}

            </table>
          </div>
        </div>
      </div>
      {/* <!--/ Hoverable Table rows --> */}
    </>
  )
}

export default AllProject