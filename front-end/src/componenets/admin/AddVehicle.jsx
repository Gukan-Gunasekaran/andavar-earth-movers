import { useState } from "react";
import { addVehicles } from "../../services/vehicleServices";

function AddVehicle() {
  const [vehicle, setVehicle] = useState({
    name: "",
    price: "",
    category: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setVehicle((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", vehicle.name);
    formData.append("price", vehicle.price);
    formData.append("category", vehicle.category);
    formData.append("image", vehicle.image);
    try {
      const response = await addVehicles(formData);
      console.log(response.data);
      alert("vehicle added sucessfully");
      setVehicle({
        name: "",
        category: "",
        price:"",
        image: null,
      });

      e.target.reset();
    } catch (e) {
      console.error(e);
      alert("unable to add");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center bg-dark vh-100">
      <div className="col-12 col-lg-4 card rounded-4 bg-dark text-light border-secondary">
        <form onSubmit={handleSubmit}>
          <div className="d-flex justify-content-center text-dark card-header bg-warning h1">
            Vehicle
          </div>
          <div className="card-body">
            <div>
              <label htmlFor="image">image</label>
              <input
                type="file"
                className="form-control"
                id="image"
                name="image"
                accept="image/*"
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                placeholder="mahindra,mf,jcb..."
                value={vehicle.name}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="price">price</label>
              <input
                type="number"
                className="form-control"
                placeholder="enter default the hourly amount"
                value={vehicle.price}
                onChange={handleChange}
                id="price"
                name="price"
                step="0.01"
                min="0"
              />
            </div>
            <div>
              <label htmlFor="">Category</label>
              <input
                type="text"
                id="category"
                name="category"
                className="form-control"
                placeholder="tractor,traveller,loader..."
                value={vehicle.category}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="d-flex justify-content-center gap-5 mt-3 mb-4">
            <button className="btn bg-danger-subtle text-danger px-5" type="reset">
              clear
            </button>
            <button className="btn bg-success-subtle text-success px-5" type="submit">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default AddVehicle;
