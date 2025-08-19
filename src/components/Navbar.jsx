import { useState, useRef, useEffect } from "react";
import codex from "../assets/htmlcodex-2x.png";
import { Link } from "react-router-dom";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const Navbar = () => {
  const [showSearch, setShowSearch] = useState(false);
  const searchBoxRef = useRef();

  useEffect(() => {
    function handleClickOutside(event) {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target)) {
        setShowSearch(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <style>{`
         .title-ho:hover {
          color: rgb(13, 110, 253);
        }
      `}</style>
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm py-3">
        <div className="container-fluid">
          <Link className="navbar-brand ps-3" to="/">
            <img src={codex} alt="HTML Codex" height="40" />
          </Link>

          {/* Hamburger toggler */}
          <button 
            className="navbar-toggler me-3" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarContent" 
            aria-controls="navbarContent" 
            aria-expanded="false" 
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarContent">
            <ul className="navbar-nav ms-auto align-items-lg-center">
              <li className="nav-item px-2">
                <Link className="nav-link fw-bold title-ho" to="/free-template">Free Templates</Link>
              </li>
              <li className="nav-item px-2">
                <Link className="nav-link fw-bold title-ho" to="/premium-templates">Premium Templates</Link>
              </li>
              <li className="nav-item px-2">
                <Link className="nav-link fw-bold title-ho" to="/template-license">Template License</Link>
              </li>
              <li className="nav-item px-2">
                <Link className="nav-link fw-bold title-ho" to="/remove-credit">Remove Credit</Link>
              </li>
              <li className="nav-item px-2">
                <Link className="nav-link fw-bold title-ho" to="/contact-us">Contact Us</Link>
              </li>
              <li className="nav-item px-2 position-relative">
                <button
                  className="btn btn-link text-decoration-none"
                  onClick={() => setShowSearch(!showSearch)}
                >
                  <i className="bi bi-search"></i>
                </button>
                {showSearch && (
                  <div 
                    ref={searchBoxRef}
                    className="card shadow p-3 position-absolute"
                    style={{ top: '40px', right: '0', zIndex: '1050', width: '250px' }}
                  >
                    <div className="d-flex justify-content-end">
                      <button className="btn-close" onClick={() => setShowSearch(false)}></button>
                    </div>
                    <input 
                      type="text"
                      className="form-control mb-3"
                      placeholder="Type here to search..."
                    />
                    <button className="btn btn-primary w-100">SEARCH</button>
                  </div>
                )}
              </li>
              <li className="nav-item px-1">
                <button
                  className="btn btn-link text-decoration-none"
                  type="button"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#offcanvasRight"
                  aria-controls="offcanvasRight"
                >
                  <i className="bi bi-list" style={{ fontSize: '1.5rem', color:'black' }}></i>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Offcanvas Sidebar */}
      <div
        className="offcanvas offcanvas-end"
        tabIndex="-1"
        id="offcanvasRight"
        aria-labelledby="offcanvasRightLabel"
        style={{ width: '300px', backgroundColor: '#bdc0c2' }}
      >
        <div className="offcanvas-header" style={{ backgroundColor: '#fff' }}>
          <button
            type="button"
            className="btn-close text-reset"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <div className="card shadow-sm mb-4 p-3">
            <ul className="list-unstyled mb-0">
              <li><Link className="nav-link" to="/free-template">HTML Templates</Link></li><hr/>
              <li><Link className="nav-link" to="#">HTML Landing Pages</Link></li><hr/>
              <li><Link className="nav-link" to="#">HTML Email Templates</Link></li><hr/>
              <li><Link className="nav-link" to="#">HTML Snippets</Link></li>
            </ul>
          </div>
          <div className="card shadow-sm mb-4 p-3">
            <ul className="list-unstyled mb-0">
              <li><Link className="nav-link" to="/about-us">About Us</Link></li><hr/>
              <li><Link className="nav-link" to="/contact-us">Contact Us</Link></li><hr/>
              <li><Link className="nav-link" to="/privacy-policy">Privacy Policy</Link></li><hr/>
              <li><Link className="nav-link" to="/terms-and-condition">Terms & Conditions</Link></li>
            </ul>
          </div>
          <div className="d-flex justify-content-center mt-4" style={{ gap: '1rem', backgroundColor: '#fff', padding: '10px' }}>
            <Link to="#"><i className="bi bi-twitter fs-1 me-3" style={{color: 'black'}}></i></Link>
            <Link to="#"><i className="bi bi-facebook fs-1 me-3"></i></Link>
            <Link to="#"><i className="bi bi-pinterest fs-1" style={{ color: 'brown' }}></i></Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
