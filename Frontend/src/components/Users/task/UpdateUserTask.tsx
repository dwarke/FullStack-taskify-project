import { useEffect, useState, type ChangeEvent } from "react"
import { Form, useNavigate, useParams } from "react-router-dom"
import type { Project, task } from "../../../types"
const baseUrl = import.meta.env.VITE_BASE_URL
const UpdateUserTask = () => {

  const [addTask, setAddTask] = useState<task>({
    projectId: "",
    title: "",
    description: "",
    assignee: [] as string[],
    status: "",
    dueDate: "",
    priority: "",
    file: [],
  })
  const [projects, setProjects] = useState<Project>();
  const token = localStorage.getItem("token")
  const parsedToken = token ? JSON.parse(token) : "";
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    const getTask = async () => {
      const res = await fetch(`${baseUrl}manager/task/getTask/${id}`, {
        headers: {
          authorization: parsedToken
        },
      });
      const data = await res.json();

      setAddTask(data.data)
    }
    const fetchProjects = async () => {
      const res = await fetch(`${baseUrl}user/getProject/${id}`, {
        headers: {
          authorization: parsedToken
        }
      });
      const data = await res.json();
      setProjects(data.data);
    };
    getTask()
    fetchProjects()
  }, [])

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files ? Array.from(e.target.files) : [];
    if (selectedFiles) {
      setAddTask((prev) => ({
        ...prev,
        file: [...prev.file, ...selectedFiles]
      }));
    }
  }

  const handelTaskStatus = async () => {
    const formData = new FormData()
    formData.append("status", addTask.status);
    addTask.file.forEach((file: File) => {
      formData.append("file", file);
    });
    const res = await fetch(`${baseUrl}user/updateTaskStatus/${id}`, {
      method: "put",
      headers: {
        authorization: parsedToken
      },
      body: formData
    })
    const data = await res.json()

    console.log("data-------", data);
    navigate("/user/task");
  }

  return (
    <>
      <div className="container-xxl flex-grow-1 container-p-y">
        <div className="row">
          <h4 className="fw-bold py-3 mb-4"> Update Task </h4>
          {/* ------------- create Project----------------------- */}
          <div className="col-md-6 py-3">
            {/* {globalError && <div className="alert alert-danger">{globalError} </div>} */}
            <div className="card mb-4 ">
              <Form className="card-body">
                <div className="mb-3">
                  <label htmlFor="project" className="form-label">Project</label>
                  <select
                    className={`form-select `} /* ${errors.projectId ? "is-invalid" : ""}*/
                    value={addTask.projectId}
                    onChange={(e) => setAddTask(prev => ({ ...prev, projectId: e.target.value }))}
                    disabled
                  >
                    <option value="">Select Project</option>

                    <option key={projects?._id} value={projects?._id}>{projects?.title}</option>

                  </select>
                  {/* {errors.projectId && <div className="invalid-feedback">{errors.projectId}</div>} */}
                </div>

                <div className="mb-3">
                  <label htmlFor="task" className="form-label">Task</label>
                  <input
                    id="task"
                    name="task"
                    type="text"
                    placeholder="Task Name"
                    //  ${errors.title ? "is-invalid" : ""}
                    className={`form-control`}
                    value={addTask.title}
                    onChange={(e) => setAddTask(prev => ({ ...prev, title: e.target.value }))}
                    disabled
                  />
                  {/* // {errors.title && <div className="invalid-feedback">{errors.title}</div>} */}
                </div>

                <div className="mb-3">
                  <label className="form-label">Status</label>
                  <div
                  // className={`${errors.status ? "is-invalid" : ""}`}
                  >
                    <label className="me-2">
                      <input
                        type="radio"
                        value="inProgress"
                        checked={addTask.status === "inProgress"}
                        onChange={(e) => setAddTask(prev => ({ ...prev, status: e.target.value }))}
                      /> In Progress
                    </label>
                    <label className="me-2">
                      <input
                        type="radio"
                        value="toDo"
                        checked={addTask.status === "toDo"}
                        onChange={(e) => setAddTask(prev => ({ ...prev, status: e.target.value }))}
                      /> To Do
                    </label>
                    <label>
                      <input
                        type="radio"
                        value="done"
                        checked={addTask.status === "done"}
                        onChange={(e) => setAddTask(prev => ({ ...prev, status: e.target.value }))}
                      /> Done
                    </label>
                  </div>
                  {/* {errors.status && <div className="invalid-feedback">{errors.status}</div>} */}
                </div>

                <div className="mb-3">
                  <label className="form-label">File Upload</label>
                  <input type="file"
                    //  ${errors.file ? "is-invalid" : ""}
                    className={`form-control`}
                    onChange={handleFileChange}
                  />
                  {/* {errors.file && <div className="invalid-feedback">{errors.file}</div>} */}
                </div>

                <button type="submit"
                  onClick={handelTaskStatus}
                  className="btn btn-primary">Submit</button>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default UpdateUserTask