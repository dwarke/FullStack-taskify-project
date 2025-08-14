/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState, type ChangeEvent, type FormEvent, } from "react";
import { Form, useNavigate, useParams } from "react-router-dom";
import type { Project, task, User } from "../../../types";
const baseUrl = import.meta.env.VITE_BASE_URL;

const UpdateTask = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [projectData, setProjectData] = useState<task>({
    projectId: "",
    title: "",
    description: "",
    assignee: [] as string[],
    status: "",
    dueDate: "",
    priority: "",
    file: [],
  })
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [globalError, setGlobalError] = useState<string>()
  const token = localStorage.getItem("token");
  const parsedToken = token ? JSON.parse(token) : "";
  const navigate = useNavigate();
  const { id } = useParams()

  const formatDateToInput = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toISOString().split("T")[0]; // YYYY-MM-DD
  };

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

    const GetTask = async () => {
      const res = await fetch(`${baseUrl}manager/task/getTask/${id}`, {
        headers: {
          authorization: parsedToken
        },
      });
      const data = await res.json();
      console.log("data-----", data);
      setProjectData(data.data)
    }

    fetchProjects();
    fetchUsers();
    GetTask()
  }, []);


  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files ? Array.from(e.target.files) : [];
    if (selectedFiles) {
      setProjectData((prev) => ({
        ...prev,
        file: [...prev.file, ...selectedFiles]
      }));
    }
  };
  const handleAssigneeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const userId = e.target.value;
    const isChecked = e.target.checked;

    setProjectData((prev) => {
      const updatedAssignees = isChecked
        ? [...prev.assignee, userId] // Add if checked
        : prev.assignee.filter((id) => id !== userId); // Remove if unchecked

      return {
        ...prev,
        assignee: updatedAssignees,
      };
    });
  };

  const validation = () => {
    const newErrors: { [key: string]: string } = {};
    if (projectData.projectId.length === 0) newErrors.projectId = "Select at least one Assignee."
    if (!projectData.description) newErrors.description = "Description is required."
    if (!projectData.title) newErrors.title = "Task Name is required."
    if (!projectData.priority) newErrors.priority = "priority is required."
    if (!projectData.status) newErrors.status = "Status is required."
    if (!projectData.dueDate) newErrors.dueDate = "Due Date is required."
    if (!projectData.file) newErrors.file = "Task image is required."
    if (projectData.assignee.length === 0) newErrors.assignee = "Select at least one Assignee."
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  const handleUpdateTask = async (e: FormEvent) => {
    e.preventDefault();
    if (!validation()) return

    const formData = new FormData();
    formData.append("projectName", projectData.projectId);
    formData.append("title", projectData.title);
    formData.append("priority", projectData.priority);
    formData.append("description", projectData.description);
    formData.append("dueDate", projectData.dueDate);
    formData.append("status", projectData.status);
    projectData.file.forEach((file: File) => {
      formData.append("file", file);
    });
    projectData.assignee.forEach((assignee) => {
      formData.append("assignee", assignee);
    });

    try {
      const res = await fetch(`${baseUrl}manager/task/updateTask/${id}`, {
        method: "put",
        headers: {
          authorization: parsedToken
        },
        body: formData,

      });
      const data = await res.json();
      if (data.success === false) {
        console.error("Error submitting task:", data);
        setGlobalError(data.message)
        return
      }
      console.log("success: ", data);
      navigate("/all_task");

    } catch (error) {
      console.error("Error submitting task:", error);
      setGlobalError("Network error or server unavailable.");
    }
  };

  return (
    <div className="container-xxl flex-grow-1 container-p-y">
      <div className="row">
        <h4 className="fw-bold py-3 mb-4"> Create Task </h4>
        {/* ------------- create Project----------------------- */}
        <div className="col-md-6 py-3">
          {globalError && <div className="alert alert-danger">{globalError} </div>}
          <div className="card mb-4 ">
            <Form className="card-body">
              <div className="mb-3">
                <label className="form-label">Project</label>
                <select
                  className={`form-select ${errors.projectId ? "is-invalid" : ""}`}
                  value={projectData.projectId}
                  onChange={(e) => setProjectData(prev => ({ ...prev, projectId: e.target.value }))}
                  disabled
                >
                  <option value="">Select Project</option>
                  {projects.map((project) => (
                    <option key={project._id} value={project._id}>{project.title}</option>
                  ))}
                </select>
                {errors.projectId && <div className="invalid-feedback">{errors.projectId}</div>}
              </div>
              {/* <div className="mb-3">
                <label htmlFor="project" className="form-label">Project</label>
                <input
                  id="project"
                  name="project"
                  key={projectData._id}
                  type="text"
                  placeholder="Project Name"
                  className="form-control"
                  value={projectData.title}
                  onChange={(e) => setProjectData(prev => ({ ...prev, projectId: e.target.value }))}
                  disabled
                />
                {errors.projectId && <div className="invalid-feedback">{errors.projectId}</div>}
              </div> */}
              <div className="mb-3">
                <label className="form-label">Task</label>
                <input
                  type="text"
                  placeholder="Task Name"
                  className={`form-control ${errors.title ? "is-invalid" : ""}`}
                  value={projectData.title}
                  onChange={(e) => setProjectData(prev => ({ ...prev, title: e.target.value }))}
                />
                {errors.title && <div className="invalid-feedback">{errors.title}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  placeholder="Description..."
                  className={`form-control ${errors.description ? "is-invalid" : ""}`}
                  value={projectData.description}
                  onChange={(e) => setProjectData(prev => ({ ...prev, description: e.target.value }))}
                ></textarea>
                {errors.description && <div className="invalid-feedback">{errors.description}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Due Date</label>
                <input
                  type="date"
                  className={`form-control ${errors.dueDate ? "is-invalid" : ""}`}
                  value={formatDateToInput(projectData.dueDate)}
                  onChange={(e) => setProjectData(prev => ({ ...prev, dueDate: e.target.value }))} />
                {errors.dueDate && <div className="invalid-feedback">{errors.dueDate}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Priority</label>
                <div className={`${errors.priority ? "is-invalid" : ""}`}>
                  <label className="me-2">
                    <input
                      type="radio"
                      value="high"
                      checked={projectData.priority === "high"}
                      onChange={(e) => setProjectData(prev => ({ ...prev, priority: e.target.value }))}
                    /> High
                  </label>
                  <label className="me-2">
                    <input
                      type="radio"
                      value="medium"
                      checked={projectData.priority === "medium"}
                      onChange={(e) => setProjectData(prev => ({ ...prev, priority: e.target.value }))}
                    /> Medium
                  </label>
                  <label>
                    <input
                      type="radio"
                      value="low"
                      checked={projectData.priority === "low"}
                      onChange={(e) => setProjectData(prev => ({ ...prev, priority: e.target.value }))}
                    /> Low
                  </label>
                </div>
                {errors.priority && <div className="invalid-feedback">{errors.priority}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Status</label>
                <div className={`${errors.status ? "is-invalid" : ""}`}>
                  <label className="me-2">
                    <input
                      type="radio"
                      value="inProgress"
                      checked={projectData.status === "inProgress"}
                      onChange={(e) => setProjectData(prev => ({ ...prev, status: e.target.value }))}
                    /> In Progress
                  </label>
                  <label className="me-2">
                    <input
                      type="radio"
                      value="toDo"
                      checked={projectData.status === "toDo"}
                      onChange={(e) => setProjectData(prev => ({ ...prev, status: e.target.value }))}
                    /> To Do
                  </label>
                  <label>
                    <input
                      type="radio"
                      value="done"
                      checked={projectData.status === "done"}
                      onChange={(e) => setProjectData(prev => ({ ...prev, status: e.target.value }))}
                    /> Done
                  </label>
                </div>
                {errors.status && <div className="invalid-feedback">{errors.status}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Assignees</label>
                <div className="dropdown" >
                  <button
                    className="btn btn-outline-secondary dropdown-toggle"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"

                  >
                    {projectData.assignee.length > 0 ? `${projectData.assignee.length} selected` : "Select Assignees"}
                  </button>
                  <ul className={`dropdown-menu p-2 ${errors.assignee ? "is-invalid" : ""}`} style={{ maxHeight: "200px", overflowY: "auto" }}>
                    {users.map((user) => (
                      <li key={user._id}>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value={user._id}
                            id={`assignee-${user._id}`}
                            checked={projectData.assignee.includes(user._id)}
                            onChange={handleAssigneeChange}
                          />
                          <label className="form-check-label" htmlFor={`assignee-${user._id}`}>
                            {user.name}
                          </label>
                        </div>
                      </li>
                    ))}
                  </ul>
                  {errors.assignee && <div className="invalid-feedback">{errors.assignee}</div>}
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">File Upload</label>
                <input type="file" className={`form-control ${errors.file ? "is-invalid" : ""}`} onChange={handleFileChange} />
                {errors.file && <div className="invalid-feedback">{errors.file}</div>}
              </div>

              <button type="submit" onClick={handleUpdateTask} className="btn btn-primary">Submit</button>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateTask;
