import { useState } from "react";

function OrdersNav({setColumn,setSval,colum}) {
  const handleSelect = (e) => {
    setColumn(e.target.value);
    setCurrentPage(1);
  };
  return (
    <div className="d-flex flex-row flex-wrap justify-content-end justify-content-sm-center gap-2 bg-dark p-2">
      <span>
        <select
          id="colum"
          name="colum"
          className="form-select form-select-sm"
          value={colum}
          onChange={handleSelect}
        >
          <option hidden>Sort</option>
          <option value="customer">name</option>
          <option value="vehicle">vehicle</option>
          <option value="phone">phone</option>
          <option value="city">city</option>
          <option value="taluk">taluk</option>
          <option value="district">district</option>
        </select>
      </span>

      <span>
        <input
          type="text"
          name="sVal"
          className="form-control form-control-sm "
          onChange={(e) => {
            const value = e.target.value;
            setSval(value.charAt(0).toUpperCase() + value.slice(1));
          }}
          style={{ width: "180px", maxWidth: "100%" }}
        />
      </span>

      <i className="bi btn btn-sm bg-dark rounded bi-search text-white border-warning"></i>
    </div>
  );
}
export default OrdersNav;
