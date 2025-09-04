// App.tsx
import { Outlet } from "react-router-dom";
import "./App.css";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";

import NavAdmin from "./components/NavAdmin";
import NavManager from "./components/NavManager";
import NavUser from "./components/NavUser";

function App() {
  // get user role from localStorage (or context)
  const user = localStorage.getItem("user");
  const role = user ? JSON.parse(user).role : null;

  // pick navbar dynamically
  const getNav = () => {
    switch (role) {
      case "Admin":
        return <NavAdmin />;
      case "Project Manager":
        return <NavManager />;
      case "User":
        return <NavUser />;
      default:
        return null; 
    }
  };

  return (
    <div className="layout-wrapper layout-content-navbar">
      <div className="layout-container">
        {getNav()}
        <div className="layout-page">
          <SearchBar />
          <Outlet />
          <div className="content-backdrop fade"></div>
          <Footer />
        </div>
      </div>
      <div className="layout-overlay layout-menu-toggle"></div>
    </div>
  );
}

export default App;
