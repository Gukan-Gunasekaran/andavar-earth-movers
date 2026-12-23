import axios from "axios";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import API from "../services/api";
import { dbIndexing } from "../services/aiServices";
import { TailSpin } from "react-loader-spinner";
function Booking() {
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const title = location.state?.title || "Vehicle";
  const BASE_URL = "http://localhost:8080";
  const HOST_URL = "https://andavar-earth-movers.onrender.com";
  const HandleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    for (const [key, value] of formData.entries()) {
      if (typeof value === "string" && value.length > 0) {
        formData.set(key, value.charAt(0).toUpperCase() + value.slice(1));
      }
    }
    const data = Object.fromEntries(formData.entries());
    data.vehicle = title;
    const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    try {
      await delay(5000);
      setLoading(true);
      const response = await API.post("/order/save", data);
      console.log(response.data);
      alert("booked sucessfully");
    } catch (e) {
      console.error(e);
    } finally {
      dbIndexing();
      setLoading(false);
    }
  };
  return (
    <div className="vh-100 bg-dark">
      <div className="container-fluid py-4 mb-5">
        {loading && (
          <div
            className="modal fade show d-block"
            tabIndex="-1"
            role="dialog"
            aria-modal="true"
            style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content text-center p-4">
                <TailSpin
                  visible={true}
                  height="70"
                  width="70"
                  color="#198754"
                />

                <h5 className="mt-3">Processing Your Booking</h5>

                <p className="text-muted mb-0">
                  Please wait while we process your request...
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-5">
            <div className="card shadow">
              <form className="form" onSubmit={HandleSubmit}>
                <h1 className="card-header bg-warning h2 fs-4">{title}</h1>
                <div className="card-body">
                  <div className="row g-3">
                    {/* Name */}
                    <div className="col-12">
                      <label htmlFor="name" className="form-label">
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        className="form-control  text-capitalize"
                        name="customer"
                        required
                      />
                    </div>

                    {/* Phone */}
                    <div className="col-12 col-md-6">
                      <label htmlFor="phno" className="form-label">
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phno"
                        maxLength={10}
                        pattern="[0-9]{10}"
                        className="form-control "
                        name="phone"
                        required
                      />
                    </div>

                    {/* Street */}
                    <div className="col-12 col-md-6">
                      <label htmlFor="street" className="form-label">
                        Street
                      </label>
                      <input
                        type="text"
                        id="street"
                        className="form-control text-capitalize"
                        name="street"
                        required
                      />
                    </div>

                    {/* City */}
                    <div className="col-12 col-md-6">
                      <label htmlFor="city" className="form-label">
                        City
                      </label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        className="form-control text-capitalize"
                        required
                      />
                    </div>

                    {/* Taluk */}
                    <div className="col-12 col-md-6">
                      <label htmlFor="taluk" className="form-label">
                        Taluk
                      </label>
                      <input
                        type="text"
                        id="taluk"
                        className="form-control text-capitalize"
                        name="taluk"
                        required
                      />
                    </div>

                    {/* District */}
                    <div className="col-12">
                      <label htmlFor="dist" className="form-label">
                        District
                      </label>
                      <select
                        name="district"
                        id="dist"
                        className="form-select"
                        required
                      >
                        <option value="">Select District</option>
                        <option value="Ariyalur">Ariyalur</option>
                        <option value="Trichy">Trichy</option>
                        <option value="Thanjavur">Thanjavur</option>
                      </select>
                    </div>

                    {/* Buttons */}
                    <div className="col-12 d-flex flex-wrap gap-2">
                      <button
                        className="btn btn-success flex-grow-1"
                        type="submit"
                      >
                        Submit
                      </button>

                      <button
                        className="btn btn-danger flex-grow-1"
                        type="reset"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Booking;