import { useEffect, useState } from "react";
import { deleteOrder, getOrders } from "../../services/OrderService";
import { Link } from "react-router-dom";
import Edit from "../Edit";
import Orders from "./Orders";
import DashBoardNav from "./OrdersNav";
import DashBoardSlide from "./DashBoardSlide";
import Modify from "./Modify";
import Settings from "./Settings";
import DBQuery from "./DBQuery";

function DashBoard() {
  const [sVal, setSval] = useState("");
  const [selectedOption, setSelectedOption] = useState("ORDERS");
  const [editOrder, setEditOrder] = useState(null);

  const handleBack = () => {
    setEditOrder(null);
  };

  return (
    <>
      <div className="d-flex flex-column min-vh-100">
         <div className=" bg-warning">
          <h1>{selectedOption}</h1>
         </div>
        <div className="d-flex flex-column flex-md-row flex-grow-1 w-100">
          
          <DashBoardSlide onOptionChange={setSelectedOption} />
          <main className="flex-grow-1 min-w-0 bg-dark">
            <div className="container-fluid px-0">
              {selectedOption === "ORDERS" &&
                (editOrder ? (
                  <Edit order={editOrder} onBack={handleBack} />
                ) : (
                  <>
                   <Orders setEditOrder={setEditOrder} />
                  <DBQuery/>
                  </>
                ))}

              {selectedOption === "MODIFY" && <Modify />}
              {selectedOption === "SETTINGS" && <Settings/>}

            </div>
          </main>
        </div>
      </div>
    </>
  );
}
export default DashBoard;
