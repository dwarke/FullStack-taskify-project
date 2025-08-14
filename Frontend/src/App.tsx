import { Outlet } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Nav from './components/Nav'
import SearchBar from './components/SearchBar'


function App() {

  return (
    <>
      <div className="layout-wrapper layout-content-navbar">
        <div className="layout-container">
          <Nav />
              <div className="layout-page">
                <SearchBar />
                <Outlet></Outlet>
                <div className="content-backdrop fade"></div>
                <Footer />
              </div>
        </div>
        <div className="layout-overlay layout-menu-toggle"></div>
      </div>
    </>
  )
}

export default App
