import "dotenv/config";
import express from "express";
import cors from "cors";

import { sequelize } from "./models";

import authorRoutes from "./routes/AuthorRoute";
import bookRoutes from "./routes/BookRoute";
import employeeRoutes from "./routes/EmployeeRoute";
import customerRoutes from "./routes/CustomerRoute";
import orderRoutes from "./routes/OrderRoute";
import orderItemRoutes from "./routes/OrderItemRoute";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Bookstore API is running",
  });
});

app.use("/api/authors", authorRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/order-items", orderItemRoutes);

const PORT = Number(process.env.PORT) || 5000;

sequelize
  .authenticate()
  .then(() => {
    console.log("Database connected successfully");

    app.listen(PORT, () => {
      console.log(`API running at http://localhost:${PORT}`);
    });
  })
  .catch((error: Error) => {
    console.error("Database connection failed:", error.message);
  });