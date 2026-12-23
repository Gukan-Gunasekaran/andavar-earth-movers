import developer from "../../assets/naveen.jpeg";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { deleteVehicle, getVehicles } from "../../services/vehicleServices";

function Modify() {
  const [vehicles, setVehicles] = useState([]);
  useEffect(() => {
    loadVehicles();
  }, []);

  const [vid, setVid] = useState(null);

  const handleDelete = (vid) => {
    if (!vid) return;
    const confirmed = window.confirm(
      "Are you sure you want to delete this order?",
    );

    if (!confirmed) return;
    deleteVehicle(vid)
      .then(() => {
        setVid("");
        alert("deleted successfully");
        loadVehicles();
      })
      .catch((error) => console.error(error))
  };
  const loadVehicles = async () => {
    await getVehicles()
      .then((response) => {
        const data = response.data;
        console.log("API response:", data);
        if (Array.isArray(data)) {
          setVehicles(data);
        } else if (Array.isArray(data?.content)) {
          setVehicles(data.content);
        } else {
          console.error("Unexpected API response:", data);
          setVehicles([]);
        }
      })
      .catch((e) => {
        console.error(error);
      });
  };
  return (
    <>
      <div className=" d-flex flex-column col-12 gap-2 justify-content-center col-lg-12 pt-4">
        <div className="d-flex card gap-2  justify-content-center bg-dark border-primary col-lg-6">
          <div className="fs-5 pt-3 ps-3 text-light">Vehicle Operations</div>
          <div className="d-flex flex-column flex-sm-row  py-4 justify-content-center gap-2">
            <Link
              className="btn btn-primary text-light btn-outline-dark"
              to="/addVehicle"
            >
              add
            </Link>
            <button
              className="btn btn-warning btn-outline-dark"
              hidden
            ></button>
            <button
              className="btn btn-danger text-light btn-outline-dark "
              hidden
            ></button>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th className="text-light">Vid</th>
              <th className="text-light">image</th>
              <th className="text-light">name</th>
              <th className="text-light">Category</th>
              <th className="text-light">Price</th>
              <th className="text-light">edit</th>
              <th className="text-light">delete</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((vehicle) => (
              <tr key={vehicle.vid}>
                <td className="text-light">{vehicle.vid}</td>
                <td className="text-light">
                  <img
                    src={`http://localhost:8080/uploads/${vehicle.image}`}
                    alt={vehicle.image}
                    className="img-fluid rounded rounded-4 p-2"
                    height={150}
                    width={150}
                    style={{ objectFit: "cover" }}
                  />
                </td>
                <td className="text-light">{vehicle.name}</td>
                <td className="text-light">{vehicle.category}</td>
                <td className="text-light">{vehicle.price}</td>
                <td>
                  <button className="btn border-0">
                    <i className="bi bi-pencil-square text-warning"></i>
                  </button>
                </td>
                <td>
                  <button
                    className="btn btn-lg border-0"
                    onClick={()=>handleDelete(vehicle.vid)}
                  >
                    <i className="bi bi-trash text-danger"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
export default Modify;
