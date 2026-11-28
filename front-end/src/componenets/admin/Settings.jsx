import developer from "../../assets/naveen.jpeg";

function Settings() {
  return (
    <>
      <div className=" d-flex flex-column col-12 gap-2 justify-content-center col-lg-12">
        <div className="d-flex col-lg-6 mt-4 card bg-dark ps-3 d-flex gap-2 border-primary">
          <div className="text-light">PROFILE</div>
          <span>
            <img
              src={developer}
              alt=""
              className="img-fluid"
              style={{
                maxWidth: "100px",
                width: "100%",
                height: "auto",
                objectFit: "cover",
              }}
            />
          </span>
          <span className="text-light mt-auto">
            change profile{" "}
            <button className="btn text-warning border-0">
              <i className="bi bi-pencil-square"></i>
            </button>{" "}
          </span>
        </div>
      </div>
    </>
  );
}
export default Settings;
