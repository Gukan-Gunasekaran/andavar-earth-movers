import axios from "axios";
import {useNavigate} from "react-router-dom"; 
import API from '../../services/api';

function Login() {
  const navigate=useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData =new URLSearchParams(new FormData(e.target));
    await API
      .post("/login", formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      })
      .then(() => {
        alert("you logged in successfully");
        console.log("you logged in");
        navigate("/dashboard");
      })
      .catch((error) => {console.error(error);
        alert("invalid credentials");
      });
  };
  return (
    <div className="bg-dark">
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="card bg-dark text-light card-shadow border-secondary w-25">
          <form onSubmit={handleSubmit}>
            <div className="card-header bg-warning">
              <b className="text-dark">Login</b>
            </div>

            <div className="card-body">
              <div>
                <label htmlFor="mail">email</label>
                <input
                  type="email"
                  name="username"
                  id="mail"
                  className="form-control"
                />
              </div>
              <div>
                <label htmlFor="pass">password</label>
                <input
                  type="password"
                  id="pass"
                  name="password"
                  className="form-control"
                />
              </div>
              <div className="d-flex justify-content-end mt-3 gap-2">
                <button className="btn btn-dark btn-sm" type="reset">
                  clear
                </button>
                <button
                  className="btn btn-sm btn-light outline-success"
                  type="submit"
                >
                  submit
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
export default Login;
