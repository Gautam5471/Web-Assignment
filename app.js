const express = require("express");
const connectDB = require("./config/db");
const bookRoute = require("./routes/bookroutes");
const logger = require("./middleware/logger");
const authHandler = require("./middleware/authHandler");
const errorHandler = require("./middleware/errorHandler");


const app = express();

connectDB();

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static("uploads"));

app.set("view engine", "ejs");

app.use(logger);
app.use(authHandler);

app.use("/", bookRoute);

app.use(errorHandler);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

console.log("Current Directory:", process.cwd());