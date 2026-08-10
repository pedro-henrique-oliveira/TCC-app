import axios from "axios";

export const api = axios.create({
  baseURL: "http://SEU_IP:3001",
  timeout: 10000,
});
