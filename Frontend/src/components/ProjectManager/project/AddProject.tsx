import { useEffect, useState, type ChangeEvent, type FormEvent } from "react"
import { Form, useNavigate } from "react-router-dom"
import type { Project, User } from "../../../types"
const baseUrl = import.meta.env.VITE_BASE_URL;

const AddProject = () => {

  const [projects, setProjects] = useState<Project[]>([]);
  const [projectId, setProjectId] = useState<string>("");
  const [users, setUsers] = useState<User[]>([]);
  const [userId, setUserId] = useState<string[]>([])
  const [projectData, setProject] = useState<Project>({
    title: '',
    description: '',
    dueDate: '',
    status: '',
    file: [],
  })
  const [teamErrors, setTeamErrors] = useState<{ [key: string]: string }>({})
  const [projectErrors, setProjectErrors] = useState<{ [key: string]: string }>({})
  const [teamGlobalError, setTeamGlobalError] = useState<string>()
  const [projectGlobalError, setProjectGlobalError] = useState<string>()
  const token = localStorage.getItem("token");
  const parsedToken = token ? JSON.parse(token) : "";
  const navigate = useNavigate()

  useEffect(() => {
    const fetchProjects = async () => {
      const res = await fetch(`${baseUrl}manager/project/allProject`, {
        headers: {
          authorization: parsedToken
        }
      });
      const data = await res.json();
      setProjects(data.data);
    };
    const fetchUsers = async () => {
      const res = await fetch(`${baseUrl}manager/project/allUsers`, {
        headers: {
          authorization: parsedToken
        }
      });
      const data = await res.json();
      setUsers(data.data);
    };
    fetchUsers()
    fetchProjects()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const projectValidation = () => {
    const newErrors: { [key: string]: string } = {};
    if (!projectData.title) newErrors.title = "Task Name is required."
    if (!projectData.description) newErrors.description = "Description is required."
    if (!projectData.dueDate) newErrors.dueDate = "Due Date is required."
    if (!projectData.status) newErrors.status = "Status is required."
    if (!projectData.file) newErrors.file = "Task image is required."
    setProjectErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  const teamValidation = () => {
    const newErrors: { [key: string]: string } = {};
    if (projectId.length === 0) newErrors.projectId = "Select at least one Assignee."
    if (users.length === 0) newErrors.userId = "Select at least one Assignee."
    setTeamErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  const handleProjectFile = (e: ChangeEvent<HTMLInputElement>) => {
     const selectedFiles = e.target.files ? Array.from(e.target.files) : [];
    if (selectedFiles) {
      setProject((prev) => ({
        ...prev,
        file: [...prev.file, ...selectedFiles]
      }));
    }
  };

  const handleProjectForm = async (e: FormEvent) => {
    e.preventDefault();
    if (!projectValidation()) return

    const formData = new FormData();
    formData.append("title", projectData.title);
    formData.append("description", projectData.description);
    formData.append("dueDate", projectData.dueDate);
    formData.append("status", projectData.status);

    projectData.file.forEach((file) => {
      formData.append("file", file);
    });

    try {
      const project = await fetch(`${baseUrl}manager/project/addProject`, {
        method: "post",
        headers: {
          authorization: parsedToken
        },
        body: formData,
      })
      const data = await project.json();
      console.log("data-------", data);
      navigate('/manager/all_project')

    } catch (error) {
      console.error("Error submitting task:", error);
      setProjectGlobalError("Network error or server unavailable.");
    }
  }

  const handleTeamForm = async (e: FormEvent) => {
    e.preventDefault();
    if (!teamValidation()) return
    console.log("---userId", userId);

    try {
      const team = await fetch(`${baseUrl}manager/project/addTeamMember/${projectId}`, {
        method: "post",
        headers: {
          "Content-Type": "application/json",
          authorization: parsedToken,
        },
        body: JSON.stringify({ userId }),
      })
      const data = await team.json()
      console.log("data=----", data);

      navigate('/manager/all_project')

    } catch (error) {
      console.error("Error submitting task:", error);
      setTeamGlobalError("Network error or server unavailable.");
    }
  }

  const handleUsersChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setUserId(prev =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    )
  };

  return (
    <>
      <div className="container-xxl flex-grow-1 container-p-y">
        <div className="row">
          <h4 className="fw-bold py-3 mb-4"> Create Project </h4>
          {/* ------------- create Project----------------------- */}
          <div className="col-md-6 py-3">
            {projectGlobalError && <div className="alert alert-danger">{projectGlobalError} </div>}
            <div className="card mb-4 ">
              <h5 className="card-header">Create Project</h5>
              <Form className="card-body">
                <div className="mb-3">
                  <label htmlFor="exampleFormControlInput1" className="form-label">Project Name</label>
                  <input
                    type="text"
                    id="exampleFormControlInput1"
                    placeholder="Project Name"
                    value={projectData.title}
                    className={`form-control ${projectErrors.title ? "is-invalid" : ""}`}
                    onChange={(e) => setProject(prev => ({ ...prev, title: e.target.value }))}
                  />
                  {projectErrors.title && <div className="invalid-feedback">{projectErrors.title}</div>}
                </div>
                <div>
                  <label htmlFor="exampleFormControlTextarea1" className="form-label">Description</label>
                  <textarea
                    className={`form-control ${projectErrors.description ? "is-invalid" : ""}`}
                    name="description"
                    value={projectData.description}
                    onChange={(e) => setProject(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Project Description......"
                    id="exampleFormControlTextarea1"
                    rows={3}
                  ></textarea>
                  {projectErrors.description && <div className="invalid-feedback">{projectErrors.description}</div>}
                </div>
                <div className="mb-3">
                  <label htmlFor="dateInput" className="form-label">Due Date</label>
                  <input
                    type="date"
                    className={`form-control ${projectErrors.dueDate ? "is-invalid" : ""}`}
                    value={projectData.dueDate}
                    onChange={(e) => setProject(prev => ({ ...prev, dueDate: e.target.value }))}
                    id="dateInput"
                    name="dueDate"
                  />
                  {projectErrors.dueDate && <div className="invalid-feedback">{projectErrors.dueDate}</div>}
                </div>
                <div className="mb-3 ">
                  <label htmlFor="gender" className="form-label">Status</label>
                  <div className="form-check ">
                    <label className="form-check-label" htmlFor="defaultRadio1"> In Progress </label>
                    <input
                      name="inProgress"
                      value="inProgress"
                      className="form-check-input"
                      type="radio"
                      id="defaultRadio1"
                      checked={projectData.status === "inProgress"}
                      onChange={(e) => setProject(prev => ({ ...prev, status: e.target.value }))}
                    />

                  </div>
                  <div className="form-check">
                    <label className="form-check-label" htmlFor="defaultRadio2"> Canceled </label>
                    <input
                      name="canceled"
                      value="canceled"
                      className="form-check-input"
                      type="radio"
                      id="defaultRadio2"
                      checked={projectData.status === "canceled"}
                      onChange={(e) => setProject(prev => ({ ...prev, status: e.target.value }))}
                    />
                  </div>
                  <div className="form-check ">
                    <label className="form-check-label" htmlFor="defaultRadio2"> Complete </label>
                    <input
                      name="complete"
                      value="complete"
                      className="form-check-input"
                      type="radio"
                      id="defaultRadio2"
                      checked={projectData.status === "complete"}
                      onChange={(e) => setProject(prev => ({ ...prev, status: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <label htmlFor="formFile" className="form-label">Project File</label>
                  <input
                    className={`form-control ${projectErrors.file ? "is-invalid" : ""}`}
                    onChange={handleProjectFile}
                    type="file"
                    name="formFile[]"
                    id="formFile"
                    multiple
                  />
                  {projectErrors.file && <div className="invalid-feedback">{projectErrors.file}</div>}
                </div>
                <div className="mt-2">
                  <button type="submit" onClick={handleProjectForm} className="btn btn-primary me-2">Save changes</button>
                </div>
              </Form>
            </div>
          </div>
          {/* --------------- create Project team----------------------- */}
          <div className="col-md-6 py-3">
            {teamGlobalError && <div className="alert alert-danger">{teamGlobalError} </div>}
            <div className="card mb-4 ">
              <h5 className="card-header">Create Project Team</h5>
              <Form className="card-body">
                <div className="mb-3">
                  <label className="form-label">Project</label>
                  <select className={`form-select ${teamErrors.projectId ? "is-invalid" : ""}`} value={projectId} onChange={(e) => setProjectId(e.target.value)} required >
                    <option value="">Select Project</option>
                    {projects.map((project) => (
                      <option key={project._id} value={project._id}>{project.title}</option>
                    ))}
                  </select>
                  {teamErrors.projectId && <div className="invalid-feedback">{teamErrors.projectId}</div>}
                </div>

                <div className="mb-3">
                  <label className="form-label">Users</label>
                  <div className="dropdown" >
                    <button
                      className="btn btn-outline-secondary dropdown-toggle"
                      type="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      {userId?.length > 0 ? `${userId.length} selected` : "Select Users"}
                    </button>
                    <ul className={`dropdown-menu p-2 ${teamErrors.userId ? "is-invalid" : ""}`} style={{ maxHeight: "200px", overflowY: "auto" }}>
                      {users.map((user) => (
                        <li key={user._id}>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value={user._id}
                              id={`userId-${user._id}`}
                              checked={userId.includes(user._id)}
                              onChange={handleUsersChange}
                            />
                            <label className="form-check-label" htmlFor={`userId-${user._id}`}>
                              {user.name}
                            </label>
                          </div>
                        </li>
                      ))}
                    </ul>
                    {teamErrors.userId && <div className="invalid-feedback">{teamErrors.userId}</div>}
                  </div>
                </div>
                <div className="mt-2">
                  <button type="submit" onClick={handleTeamForm} className="btn btn-primary me-2">Create Team</button>
                </div>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default AddProject