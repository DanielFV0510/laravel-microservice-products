import axios from "axios";

const apiProductClient = axios.create({
  baseURL: process.env.PRODUCTS_API_URL || "http://laravel_web/api",
  timeout: 50000,
});

export default apiProductClient;
