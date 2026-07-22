const express = require("express");
const cors = require("cors");

const ApiError = require("./app/api-error");
const contactsRouter = require("./app/routes/contact.route");
const userRouter = require("./app/routes/user.route");


const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to ContactBook Application.",
  });
});

app.use("/api/contacts", contactsRouter);
app.use("/api/users", userRouter);

// handle 404 response
app.use((req, res, next) => {
  // Code ở đây sẽ chạy khi không có route được định nghĩa nào
  // khớp với yêu cầu
  return next(new ApiError(404, "Resource not found"));
});

// define error-handling middleware last
app.use((error, req, res, next) => {
  return res.status(error.statusCode || 500).json({
    message: error.message || "Internal Server Error",
  });
});

module.exports = app;