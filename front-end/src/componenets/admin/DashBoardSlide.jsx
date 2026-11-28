import { Link } from "react-router-dom";
import { useState } from "react";

function DashBoardSlide({ onOptionChange }) {
  const [currenElement, setCurrentElement] = useState("orders");
  return (
    <aside className="bg-dark text-light flex-shrink-0 sidebar">
      <ul className="d-flex flex-row flex-md-column justify-content-around justify-content-md-start align-items-center align-items-md-start list-unstyled gap-5 gap-md-3 p-2 p-md-3 mb-0">
        {" "}
        <li>
          <button
            className="nav-link fs-6 py-3"
            onClick={() => {
              setCurrentElement("ORDERS");
              onOptionChange("ORDERS");
              console.log(currenElement);
            }}
          >
            Orders
          </button>
        </li>
        <li>
          <button
            className="nav-link fs-6 py-3"
            onClick={() => {
              setCurrentElement("MODIFY");
              onOptionChange("MODIFY");
              console.log(currenElement);
            }}
          >
            Modify
          </button>
        </li>
        <li>
          <button
            className="nav-link py-3 fs-6"
            onClick={() => {
              setCurrentElement("SETTINGS");
              console.log(currenElement);
              onOptionChange("SETTINGS");
            }}
          >
            Settings
          </button>
        </li>
      </ul>
    </aside>
  );
}
export default DashBoardSlide;
