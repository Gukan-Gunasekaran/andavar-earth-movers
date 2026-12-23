import API from "../../services/api";

function Signup() {
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    if (data.password !== data.rePassword) {
      alert("Passwords do not match");
      return;
    }

    // Remove rePassword before sending to backend
    delete data.rePassword;

    try {
      const response = await API.post("/user/save", data);
      console.log(response.data);
      alert("Registered successfully");
      window.location.href="/login";
    } catch (e) {
      console.error(e);
    }
  };
  return (
    <>
      <div className="d-flex justify-content-center align-items-center vh-100">
        <form onSubmit={handleSubmit}>
          <div className="card d-flex">
            <div className="card-header bg-primary text-light d-flex justify-content-center h2">
              Signup
            </div>
            <div className="card-body">
               <div>
                <label htmlFor="name">user name</label>
                <input
                  className="form-control"
                  type="text"
                  id="name"
                  name="name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email">email</label>
                <input
                  className="form-control"
                  type="email"
                  id="username"
                  name="username"
                />
              </div>
              <div>
                <label htmlFor="password">password</label>
                <input
                  type="password"
                  className="form-control"
                  name="password"
                  id="password"
                  minLength={8}
                  maxLength={12}
                  required
                />
              </div>
              <div>
                <label htmlFor="re-password">retype password</label>
                <input
                  type="password"
                  className="form-control"
                  id="re-password"
                  name="rePassword"
                  minLength={8}
                  maxLength={12}
                  required
                />
                <input type="text" value="default" hidden />
              </div>
              <div className="d-flex gap-2 justify-content-center mt-3 mb-4">
                <button className="btn btn-danger" type="reset">
                  clear
                </button>
                <button className="btn btn-success" type="submit">
                  submit
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
export default Signup;
