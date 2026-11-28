import { useEffect, useState } from "react";
import Edit from "../Edit";
import OrdersNav from "./OrdersNav";
import { deleteOrder, getOrders } from "../../services/OrderService";

function Orders({ setEditOrder }) {
  const [orders, setOrders] = useState([]);

  const [colum, setColumn] = useState("orderId");
  const [sVal, setSval] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    loadOrders();
  }, [currentPage, colum, sVal]);

  const loadOrders = (page = currentPage, column = colum, value = sVal) => {
    getOrders(page, column, value)
      .then((response) => {
        const data = response.data;

        console.log("API Response:", data);

        if (Array.isArray(data)) {
          setOrders(data);
        } else if (Array.isArray(data?.content)) {
          setOrders(data.content);
        } else {
          console.error("Unexpected API response:", data);
          setOrders([]);
        }
      })
      .catch((error) => {
        console.error("Order loading failed:", error);
        setOrders([]);
      });
  };
  const handleNext = () => {
    setCurrentPage((prev) => prev + 1);
  };

  const handlePrev = () => {
    setCurrentPage((prev) => prev - 1);
  };

  const [d_id, setD_id] = useState("");

  const handleDelete = (d_id) => {
    if (!d_id) return;

    deleteOrder(d_id)
      .then(() => {
        setD_id("");
        alert("deleted successfully");
        if (orders.length === 1 && currentPage > 1) {
          setCurrentPage((prev) => prev - 1);
        } else {
          loadOrders();
        }
      })
      .catch((error) => console.error(error));
  };

  const handleBack = () => {
    setEditOrder(null);
  };

  return (
    <div>
      <OrdersNav setColumn={setColumn} setSval={setSval} colum={colum} />
      <div className="table-responsive rounded w-100">
        <table className="table table-dark align-middle table-hover table-bordered border-secondary ">
          <thead className="table-header">
            <tr>
              <th style={{ background: "orange", color: "black" }}>Order</th>
              <th style={{ background: "orange", color: "black" }}>Name</th>
              <th style={{ background: "orange", color: "black" }}>Phone</th>
              <th style={{ background: "orange", color: "black" }}>Vehicle</th>
              <th style={{ background: "orange", color: "black" }}>street</th>
              <th style={{ background: "orange", color: "black" }}>City</th>
              <th style={{ background: "orange", color: "black" }}>Taluk</th>
              <th style={{ background: "orange", color: "black" }}>District</th>
              <th style={{ background: "orange", color: "black" }}>Edit</th>
            </tr>
          </thead>

          <tbody className="table-content">
            {orders.map((order) => (
              <tr key={order.orderId}>
                <td>{order.orderId}</td>
                <td>{order.custName}</td>
                <td>{order.phone}</td>
                <td>{order.vehicle}</td>
                <td>{order.street}</td>
                <td>{order.city}</td>
                <td>{order.taluk}</td>
                <td>{order.district}</td>
                <td>
                  <button
                    to="edit"
                    className="btn border-0 edit-hover"
                    onClick={() => {
                      setEditOrder(order);
                    }}
                  >
                    <i className="bi bi-pencil-square text-warning"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="d-flex justify-content-center gap-2 mb-2 p-5">
        <span className="">
          <input
            type="number"
            className="form-control form-control-sm"
            name="d_id"
            value={d_id}
            onChange={(e) => setD_id(e.target.value)}
          />
        </span>
        <span>
          <button
            className="btn btn-danger btn-sm"
            onClick={() => handleDelete(d_id)}
          >
            Delete
          </button>
        </span>
        <span>
          <button
            className="btn btn-primary btn-sm"
            disabled={currentPage === 1}
            onClick={handlePrev}
          >
            <i className="bi bi-arrow-left"></i>
          </button>
          <label className=" btn btn-sm border-dark text-light">
            {currentPage}
          </label>
          <button
            className="btn btn-primary btn-sm"
            disabled={orders.length < 10}
            onClick={handleNext}
          >
            <i className="bi bi-arrow-right"></i>
          </button>
        </span>
      </div>
    </div>
  );
}
export default Orders;
