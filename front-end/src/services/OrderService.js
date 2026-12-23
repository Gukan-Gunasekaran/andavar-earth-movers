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
  return API.delete(`/order/admin/delete/${d_id}`);
};

export const editOrder = (orderId, data) => {
  return API.patch(`/order/admin/edit/${orderId}`, data);
};
