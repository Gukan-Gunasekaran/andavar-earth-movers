import API from "./api";

export const getResult = (text) => {
  return API.get("/ai/chat", { params: { message: text } });
};

export const getDBResult =(question) => {
  return API.post("/rag/ask",{question:question});
};

export const dbIndexing =()=>{
  return API.post("/rag/index-orders");
}