
import { useNavigate, Link } from "react-router-dom";
import API from "../../services/api";
import { useAuth } from "../../context/AuthContex";

function Login() {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const loginData = {
      username: formData.get("username"),
      password: formData.get("password"),
    };

    try {
      const loginResponse = await API.post(
        "/api/auth/login",
        loginData
      );

      console.log("Login response:", loginResponse.data);

      // Store JWT token
      localStorage.setItem("token", loginResponse.data.token);

      // Update authenticated user
      setUser({
        username: loginResponse.data.username,
        name: loginResponse.data.name,
        roles: loginResponse.data.roles,
      });

      navigate("/");
    } catch (error) {
      console.error("Status:", error.response?.status);
      console.error("Response:", error.response?.data);
      alert("login unsucessfull");
    }
  };

  return (
    <div className="bg-dark">
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="col-12 col-lg-3 col-md-6 col-xs-3 card bg-dark text-light card-shadow rounded-4">
          <form onSubmit={handleSubmit}>
            <div className="card-header bg-warning">
              <h2>
                <b className="text-dark">Login</b>
              </h2>
            </div>

            <div className="card-body">
              <div>
                <label htmlFor="mail">email</label>
                <input
                  type="email"
                  name="username"
                  id="mail"
                  placeholder="enter your email"
                  className="form-control"
                  required
                />
              </div>

              <div>
                <label htmlFor="pass">password</label>
                <input
                  type="password"
                  id="pass"
                  name="password"
                  placeholder="enter password"
                  className="form-control"
                  required
                />
              </div>

              <div className="d-flex justify-content-center gap-1 mb-1 mt-3">
                <span>don't have an account?</span>
                <Link style={{ color: "orange" }} to="/signup">
                  Sign-up
                </Link>
              </div>

              <div className="d-flex flex-column justify-content-center flex-sm-row gap-2">
                <button className="btn btn-danger" type="reset">
                  clear
                </button>
                <button className="btn btn-success" type="submit">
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
