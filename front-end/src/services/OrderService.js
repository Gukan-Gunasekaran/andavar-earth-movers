import axios from "axios";
import API from "./api";



export const getOrders = (currentPage, colum, sVal) => {
  return API.get("/order/get", {
    params: {
      pNo: currentPage - 1,
      col: colum,
      sVal: sVal,
    },
  });
};

export const deleteOrder = (d_id) => {
  return API.delete(`admin/order/delete/${d_id}`);
};

export const editOrder = (orderId, data) => {
  return API.patch(`admin/order/edit/${orderId}`, data);
};
