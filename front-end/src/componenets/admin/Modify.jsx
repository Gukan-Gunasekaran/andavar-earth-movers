import developer from "../../assets/naveen.jpeg";
function Modify() {
  return (
    <>
      <div className=" d-flex flex-column col-12 gap-2 justify-content-center col-lg-12 pt-4">
        
      <div className="d-flex card gap-2  justify-content-center bg-dark border-primary col-lg-6">
      <div className="fs-5 pt-3 ps-3 text-light">Vehicle Operations</div>
      <div className="d-flex flex-column flex-sm-row  py-4 justify-content-center gap-2">
        <button className="btn btn-primary text-light btn-outline-dark">
          add
        </button>
        <button className="btn btn-warning btn-outline-dark">edit</button>
        <button className="btn btn-danger text-light btn-outline-dark">
          delete
        </button>
      </div>
    </div>
       
      </div>
    </>
  );
}
export default Modify;
