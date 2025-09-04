import { useEffect, useState, type ChangeEvent, type FormEvent } from "react"
import { Form, useNavigate, useParams } from "react-router-dom"
import type { Project } from "../../../types"
const baseUrl = import.meta.env.VITE_BASE_URL;

const UpdateProject = () => {

  // const [selectedFile, setSelectedFile] = useState<string>("");
  const [projectData, setProject] = useState<Project>({
    title: '',
    description: '',
    dueDate: '',
    status: '',
    file: [],
  })
  const [projectErrors, setProjectErrors] = useState<{ [key: string]: string }>({})
  const [projectGlobalError, setProjectGlobalError] = useState<string>()
  const token = localStorage.getItem("token");
  const parsedToken = token ? JSON.parse(token) : "";
  const navigate = useNavigate()
  const { id } = useParams()

  const formatDateToInput = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toISOString().split("T")[0]; // YYYY-MM-DD
  };

  useEffect(() => {
    const getProject = async () => {
      const res = await fetch(`${baseUrl}manager/project/getProject/${id}`, {
        headers: {
          authorization: parsedToken
        }
      });
      const data = await res.json();
      setProject(data.data);
    };
    getProject()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parsedToken])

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
    projectData.file.forEach((file: File) => {
      formData.append("file", file);
    });
    try {
      const project = await fetch(`${baseUrl}manager/project/updateProject/${id}`, {
        method: "put",
        headers: {
          authorization: parsedToken
        },
        body: formData,
      })
      const data = await project.json();
       if (data.success === false) {
        console.error("Error submitting task:", data.message);
        setProjectGlobalError(data.message);
      }
      navigate('/manager/all_project')

    } catch (error) {
      console.error("Error submitting task:", error);
      setProjectGlobalError("Network error or server unavailable.");
    }
  }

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
                    value={formatDateToInput(projectData.dueDate)}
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
                      name="defaultRadio1"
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
                      name="defaultRadio2"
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
                      name="defaultRadio2"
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
                    multiple
                    className={`form-control ${projectErrors.file ? "is-invalid" : ""}`}
                    onChange={handleProjectFile}
                    type="file"
                    id="formFile"
                  />
                  {projectErrors.file && <div className="invalid-feedback">{projectErrors.file}</div>}
                </div>
                <div className="mt-2">
                  <button type="submit" onClick={handleProjectForm} className="btn btn-primary me-2">Save changes</button>
                </div>
              </Form>
            </div>
          </div>
         
        </div>
      </div>
    </>
  )
}

export default UpdateProject