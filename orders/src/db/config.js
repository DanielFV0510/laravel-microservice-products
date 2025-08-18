import 'dotenv/config';
import dotenv from "dotenv";
dotenv.config();

const configuration = {
  development: {
    username: process.env.DB_USER || "orders",
    password: process.env.DB_PASSWORD || "secret",
    database: process.env.DB_NAME || "orders",
    host: process.env.DB_HOST || "db_orders",
    port: process.env.DB_PORT || 3306,
    dialect: "mysql"
  },
  test: {
    dialect: "sqlite",
    storage: ":memory:",
    logging: false
  },
  production: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    dialect: "mysql"
  }
};
export default configuration;
