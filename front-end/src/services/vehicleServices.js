import API from "./api";

export const getVehicles=()=>{
   return API.get("/vehicle/getall");
};

export const deleteVehicle=(vid)=>{
   return API.delete(`/vehicle/delete/${vid}`)
};

export const addVehicles=(formData)=>{
   return API.post("/vehicle/save",formData)
};