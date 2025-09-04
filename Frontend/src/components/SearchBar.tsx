import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import type { UserProfile } from "../types";
const baseUrl = import.meta.env.VITE_BASE_URL;

const SearchBar = () => {

  const [user, setUser] = useState<UserProfile>({
    name: '',
    email: '',
    phone: '',
    profile: '',
    gender: '',
    DOB: '',
    role: '',
    city: '',
    state: '',
  });
  
  const token = localStorage.getItem("token");
  const parsedToken = token ? JSON.parse(token) : "";
  const navigate = useNavigate()

  useEffect(() => {
    const userData = async () => {
       try {
        const res = await fetch(`${baseUrl}userProfile`, {
          headers: {
            Authorization: parsedToken,
          },
        });
        
        if (res.status === 401) {
          // Token expired or invalid → logout
          handleLogout();
          return;
        }
        const data = await res.json();
        setUser(data.data);
      } catch (error) {
        console.error("Error fetching profile:", error);
        handleLogout(); // fallback if API fails
      }
    }
    if (!parsedToken) {
    navigate("/", { replace: true });
  }
    userData();
  }, [])

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.clear();
    navigate("/");
  };

  return (
    <>
      <nav
        className="layout-navbar container-xxl navbar navbar-expand-xl navbar-detached align-items-center bg-navbar-theme"
        id="layout-navbar"
      >
        <div className="layout-menu-toggle navbar-nav align-items-xl-center me-3 me-xl-0 d-xl-none">
          <a className="nav-item nav-link px-0 me-xl-4" href="javascript:void(0)">
            <i className="bx bx-menu bx-sm"></i>
          </a>
        </div>

        <div className="navbar-nav-right d-flex align-items-center" id="navbar-collapse">
          {/* <!-- Search --> */}
          <div className="navbar-nav align-items-center">
            <div className="nav-item d-flex align-items-center">
              <i className="bx bx-search fs-4 lh-0"></i>
              <input
                type="text"
                className="form-control border-0 shadow-none"
                placeholder="Search..."
                aria-label="Search..."
              />
            </div>
          </div>
          {/* <!-- /Search --> */}

          <ul className="navbar-nav flex-row align-items-center ms-auto">
            {/* <!-- Place this tag where you want the button to render. --> */}
            <li className="nav-item lh-1 me-3">
              <Link
                className="github-button"
                to="https://github.com/themeselection/sneat-html-admin-template-free"
                data-icon="octicon-star"
                data-size="large"
                data-show-count="true"
                aria-label="Star themeselection/sneat-html-admin-template-free on GitHub"
              >Star</Link>
            </li>

            {/* <!-- User --> */}
            <li className="nav-item navbar-dropdown dropdown-user dropdown">
              <a className="nav-link dropdown-toggle hide-arrow" href="javascript:void(0);" data-bs-toggle="dropdown">
                <div className="avatar avatar-online">
                  <img src={`${baseUrl}images/${user.profile}`} className="w-100 h-100 rounded-circle" />
                </div>
              </a>
              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  <a className="dropdown-item" href="#">
                    <div className="d-flex">
                      <div className="flex-shrink-0 me-3">
                        <div className="avatar avatar-online">
                          <img src={`${baseUrl}images/${user.profile}`} className="w-px-40 h-auto rounded-circle" />
                        </div>
                      </div>
                      <div className="flex-grow-1">
                        <span className="fw-semibold d-block">{user.name}</span>
                        <small className="text-muted">{user.role}</small>
                      </div>
                    </div>
                  </a>
                </li>
                <li>
                  <div className="dropdown-divider"></div>
                </li>
                <li>
                  <Link className="dropdown-item" to="/profile">
                    <i className="bx bx-user me-2"></i>
                    <span className="align-middle">My Profile</span>
                  </Link>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    <i className="bx bx-cog me-2"></i>
                    <span className="align-middle">Settings</span>
                  </a>
                </li>
                <li>
                  <div className="dropdown-divider"></div>
                </li>
                <li>
                  <div className="dropdown-item btn" onClick={handleLogout}>
                    <i className="bx bx-power-off me-2"></i>
                    <span className="align-middle">Log Out</span>
                  </div>
                </li>
              </ul>
            </li>
            {/* <!--/ User --> */}
          </ul>
        </div>
      </nav>
    </>
  )
}

export default SearchBar