import axios from "axios";

const API_URL = "http://localhost:8080/api/emp";

export const addEmp = (emp) => {
  return axios.post(API_URL + "/add", emp);
};

export const getEmps = () => {
  return axios.get(API_URL);
};

export const deleteEmp = (id) => {
  return axios.delete(API_URL + "/" + id);
};

export const updateEmp = (id, emp) => {
  return axios.put(API_URL + "/update/" + id, emp);
};
