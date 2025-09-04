// all task show and comment, Likes, reply

import { Link } from "react-router-dom"
import { FaHistory } from "react-icons/fa";
import { FaCommentDots } from "react-icons/fa";

const TaskComment = () => {
  return (
    <>
      <div className="container-xxl flex-grow-1 container-p-y">
        <h4 className="fw-bold py-3 mb-4">All Teams</h4>
        {/* <!-- Hoverable Table rows --> */}
        <div className="card">
          <h5 className="card-header">Project Name</h5>
          <div className="table-responsive text-nowrap">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>task</th>
                  <th>Description</th>  
                  <th>Users</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody className="table-border-bottom-0">
                <tr>
                  <td>
                    <i className="fab fa-bootstrap fa-lg text-primary me-3"></i> <strong>Bootstrap Project</strong>
                  </td>
                  <td>Jerry Milton</td>
                  <td>
                    <ul className="list-unstyled users-list m-0 avatar-group d-flex align-items-center">
                      <li
                        data-bs-toggle="tooltip"
                        data-popup="tooltip-custom"
                        data-bs-placement="top"
                        className="avatar avatar-xs pull-up"
                        title="Lilian Fuller"
                      >
                        <img src="../assets/img/avatars/5.png" alt="Avatar" className="rounded-circle" />
                      </li>
                    </ul>
                  </td>
                  <td><span className="badge bg-label-warning me-1">Pending</span></td>
                  <td>
                    <div className="dropdown">
                      <button title="comment" type="button" className="btn p-0">
                        <Link to={'/manager/update_task/'} className="text-secondary me-1  ">
                          <FaCommentDots />
                        </Link>
                      </button>
                      <button type="button" title="Delete"
                        // onClick={() => task._id && DeleteTask(task._id)} 
                        className="btn p-0 " >
                        <i className="bx bx-trash me-1 "></i>
                      </button>
                      <button type="button" className="btn p-0 " >
                        <Link title="History" to={`task_history/`}>
                          <FaHistory className="me-1 text-secondary"/>
                        </Link>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}


export default TaskComment