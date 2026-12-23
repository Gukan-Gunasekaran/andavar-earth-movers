import { useEffect, useState } from "react";
import Edit from "../Edit";
import OrdersNav from "./OrdersNav";
import { deleteOrder, getOrders } from "../../services/OrderService";
import { dbIndexing } from "../../services/aiServices";

function Orders({ setEditOrder }) {
  const [orders, setOrders] = useState([]);

  const [colum, setColumn] = useState("orderId");
  const [sVal, setSval] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [d_id, setD_id] = useState("");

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

  

  const handleDelete = (d_id) => {
    if (!d_id) return;

    const confirmed = window.confirm(
        "Are you sure you want to delete this order?"
    );

    if (!confirmed) return;

    deleteOrder(d_id)
        .then(() => {
            setD_id("");
            alert("Deleted successfully");

            if (orders.length === 1 && currentPage > 1) {
                setCurrentPage(prev => prev - 1);
            } else {
                loadOrders();
            }
        })
        .catch(error => console.error(error))
        .finally(() => dbIndexing());
};

  const handleBack = () => {
    setEditOrder(null);
  };

  return (
    <div>
      <OrdersNav setColumn={setColumn} setSval={setSval} colum={colum} />
      <div className="table-responsive rounded">
        <table className="table table-dark align-middle table-hover pt-0">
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
              <th style={{ background: "orange", color: "black" }}>Delete</th>
              <th style={{ background: "orange", color: "black" }}>Edit</th>
            </tr>
          </thead>

          <tbody className="table-content">
            {orders.map((order) => (
              <tr key={order.orderId}>
                <td>{order.orderId}</td>
                <td>{order.customer}</td>
                <td>{order.phone}</td>
                <td>{order.vehicle}</td>
                <td>{order.street}</td>
                <td>{order.city}</td>
                <td>{order.taluk}</td>
                <td>{order.district}</td>
                <td>
                  <button className="btn btn-lg border-0 text-danger" onClick={()=>
                    handleDelete(order.orderId)
                    }><i className="bi bi-trash"/></button>
                  </td>
                <td>
                  <button
                    to="edit"
                    className="btn border-0 "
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

      <div className="d-flex flex-column flex-sm-row flex-md-col justify-contents-center align-items-center col-12 col-sm-6 gap-2 pb-2">

        <div className="d-flex flex-row bg-primary card ">
          <button
            className="btn btn-sm  border-0"
            disabled={currentPage === 1}
            onClick={handlePrev}
          >
            <i className="bi bi-arrow-left text-light"></i>
          </button>

          <label className=" btn btn-sm text-light">
            {currentPage}
          </label>

          <button
            className="btn btn-sm border-0 "
            disabled={orders.length < 10}
            onClick={handleNext}
          >
            <i className="bi bi-arrow-right text-light"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
export default Orders;
