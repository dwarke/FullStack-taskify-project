import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import type { projectHistory } from "../../../types";
const baseUrl = import.meta.env.VITE_BASE_URL;

const ProjectHistory = () => {

  const { id } = useParams<string>()
  const [history, setHistory] = useState<projectHistory[]>([])
  const token = localStorage.getItem("token");
  const parsedToken = token ? JSON.parse(token) : "";

  useEffect(() => {
    const getHistory = async () => {
      const res = await fetch(`${baseUrl}manager/project/projectHistory/${id}`, {
        headers: {
          authorization: parsedToken
        }
      })
      const data = await res.json()
      setHistory(data.data)
    }

    getHistory()
  }, [])


  return (
    <>
      <div className="container-xxl flex-grow-1 container-p-y">
        <h4 className="fw-bold py-3 mb-4"><span className="text-muted fw-light">UI elements /</span> List groups</h4>
        <div className="card mb-4">
          <div className="card-body">
            <div className="row">
              {history.length > 0 ? (
                history.map((data) => (
                  <div className="col-lg-12" key={id}>
                    <h5 className="card-css card-header">
                      {data.projectName
                        ? data.projectName
                          .split(" ")
                          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                          .join(" ")
                        : ""
                      }
                    </h5>
                    <div className="demo-inline-spacing m-3">
                      <div className="list-group">

                        {data.updates.map((update) => (
                            <a
                              href="javascript:void(0);"
                              key={update._id}
                              className="list-group-item list-group-item-action flex-column align-items-start"
                            >
                              <div className="d-flex justify-content-between w-100">
                                <h6>{update.updatedDate}</h6>
                                <small>{update.updatedTime}</small>
                              </div>
                              <p className="mb-1">
                                {update.description}
                              </p>
                              <small>Donec id elit non mi porta.</small>
                            </a>
                          )
                        )}
                      </div>
                    </div>
                  </div>

                ))) : (
                <div>
                  <h5 className="card-css card-header text-center">This project does`t any Update</h5>
                </div>

              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ProjectHistory