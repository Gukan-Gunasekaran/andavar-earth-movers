import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary py-0">
      <div className="container-fluid bg-warning">
        <Link className="navbar-brand text-dark" to="#">
          A
        </Link>
        <button
          className="navbar-toggler bg-light fs-6 px-2 border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0"></ul>
          
            <Link className="btn btn-sm btn-transparent border-0" to="#">
              <i className="bi bi-person-circle fs-4 me-2"></i>
            </Link>
         
          <Link className="btn btn-secondary btn-sm text-light " to="login"> Login </Link>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;
