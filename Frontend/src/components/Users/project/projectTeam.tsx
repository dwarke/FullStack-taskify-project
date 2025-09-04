// shows project Team members and details

import { useEffect, useState } from "react";
import type { projectTeam } from "../../../types";
const baseUrl = import.meta.env.VITE_BASE_URL;
const token = localStorage.getItem("token");
const parsedToken = token ? JSON.parse(token) : "";

const ProjectTeam = () => {

  const [projects, setProject] = useState<projectTeam[]>([])

  useEffect(() => {
    const getProject = async () => {
      const res = await fetch(`${baseUrl}user/allProjectUsers`, {
        headers: {
          authorization: parsedToken
        },
      });
      const data = await res.json()
      setProject(data.data)
    }
    getProject()
  }, [])

  return (
    <>
      <div className="container-xxl flex-grow-1 container-p-y">
        <h4 className="fw-bold py-3 mb-4">Project Teams</h4>
        {/* <!-- Hoverable Table rows --> */}
        {projects.length > 0 ? (
          projects.map((project) => {
            return (
              <div className="card mb-4" key={project.projectId}>
                <h5 className="card-header">{project.projectTitle}</h5>
                <div className="table-responsive text-nowrap">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th className="text-center">Users</th>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Gender</th>
                        <th>DOB</th>
                        <th>Email</th>
                      </tr>
                    </thead>
                    <tbody className="table-border-bottom-0">
                      {project.members.map((user) => {
                        return (
                          <tr key={user._id}>
                           
                            <td className="text-center">
                              <ul className="list-unstyled users-list m-0 avatar-group d-flex align-items-center justify-content-center">
                                <li
                                  data-bs-toggle="tooltip"
                                  data-popup="tooltip-custom"
                                  data-bs-placement="top"
                                  className="avatar avatar-xs pull-up"
                                  title={user.name}
                                >
                                   <img src={`${baseUrl}images/${user.profile}`} alt={user.name} className="rounded-circle" />
                                </li>
                              </ul>
                            </td>
                            <td><i className="fab fa-angular fa-lg text-danger me-3"></i> <strong>{user?.name || "-"}</strong></td>
                            <td>{user?.phone || "-"}</td>
                            <td>{user?.gender || "-"}</td>
                            <td>{user?.DOB || "-"}</td>
                            <td>{user?.email || "-"}</td>
                          </tr>
                        )
                      })}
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
    </>
  )
}


export default ProjectTeam