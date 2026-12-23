import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContex";
import API from "../services/api";

function Navbar() {
  const { user, loading, isAdmin,setUser } = useAuth();
  if (loading) return null;
  const handleLogout = async () => {
    try {
      localStorage.removeItem("token");
      setUser(null);
      window.location.href = "/";
    } catch (e) {
      console.error(e);
      alert("logout failed");
    }
  };
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary py-0">
      <div className="container-fluid bg-warning">
        <Link className="navbar-brand text-dark" to="#">
          B2-b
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
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-2">
            <li className="nav-item">
              <Link className="nav-link" to="#">
                Orders <i className="bi bi-cart text-dark"></i>
              </Link>
            </li>
            {isAdmin && (
              <li className="nav-item">
                <Link className="nav-link" to="/dashboard">
                  Dashboard
                </Link>
              </li>
            )}
          </ul>

          {user ? (
            <>
              <span className="fw-4 pe-2">Welcome {user?.name}</span>
              <Link className="btn btn-sm btn-transparent border-0" to="#">
                <i className="bi bi-person-circle fs-4 me-2"></i>
              </Link>
              <button className="btn btn-dark btn-sm " onClick={handleLogout}>
                Logout<i className="bi bi-box-arrow-right ps-2 text-danger"></i>
              </button>
            </>
          ) : (
            <Link className="btn btn-sm btn-dark" to="/login">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
export default Navbar;
