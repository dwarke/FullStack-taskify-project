import { useEffect, useState, type FormEvent } from "react"
import { Form, useNavigate, useParams } from "react-router-dom"
import type { Project, User } from "../../../types"
const baseUrl = import.meta.env.VITE_BASE_URL;

const UpdateTeam = () => {
  const [projects, setProject] = useState<Project>();
  const [users, setUsers] = useState<User[]>([]);
  const [userId, setUserId] = useState<string[]>([])
  const [teamErrors, setTeamErrors] = useState<{ [key: string]: string }>({})
  const [teamGlobalError, setTeamGlobalError] = useState<string>()
  const token = localStorage.getItem("token");
  const parsedToken = token ? JSON.parse(token) : "";
  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(() => {
    const fetchProjects = async () => {
      const res = await fetch(`${baseUrl}manager/project/getProject/${id}`, {
        headers: {
          authorization: parsedToken
        }
      });
      const data = await res.json();
      setProject(data.data);
    };
    const getTeam = async () => {
      const res = await fetch(`${baseUrl}manager/project/getProjectTeam/${id}`, {
        headers: {
          authorization: parsedToken
        }
      });
      const data = await res.json();
      console.log("data-----",data);
      
      setUsers(data.data);
    };
    fetchProjects()
    getTeam()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parsedToken])

  const teamValidation = () => {
    const newErrors: { [key: string]: string } = {};
    if (users.length === 0) newErrors.userId = "Select at least one Assignee."
    setTeamErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  const handleTeamForm = async (e: FormEvent) => {
    e.preventDefault();
    if (!teamValidation()) return

    try {
      const team = await fetch(`${baseUrl}manager/project/deleteTeamMember/${id}`, {
        method: "put",
        headers: {
          authorization: parsedToken,
        },
        body: JSON.stringify({ userId }),
      })
      const data = await team.json()
      if (data.success === false) {
        console.error("Error submitting task:", data.message);
        setTeamGlobalError(data.message);
      }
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
         
          {/* --------------- create Project team----------------------- */}
          <div className="col-md-6 py-3">
            {teamGlobalError && <div className="alert alert-danger">{teamGlobalError} </div>}
            <div className="card mb-4 ">
              <h5 className="card-header">Remove Project Team Member</h5>
              <Form className="card-body">
                 <div className="mb-3">
                  <label htmlFor="exampleFormControlInput1" className="form-label">Project Name</label>
                  <input
                    type="text"
                    id="exampleFormControlInput1"
                    placeholder="Project Name"
                    value={projects?.title}
                    className={`form-control ${teamErrors.title ? "is-invalid" : ""}`}
                    onChange={(e) => setProject(  prev => ({ ...prev ?? { description: "", status: "", dueDate: "", file: [] }, title: e.target.value }))}
                  />
                  {teamErrors.title && <div className="invalid-feedback">{teamErrors.title}</div>}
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
                  <button type="submit" onClick={handleTeamForm} className="btn btn-primary me-2">Remove Member Team</button>
                </div>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default UpdateTeam