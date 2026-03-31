const express = require("express");
require("dotenv").config();
const connectDB = require("./config/db");

connectDB();
const port = process.env.PORT || 3000;

const app = express();

app.use(express.json());

app.use("/auth", require("./routes/auth.route"));
app.use("/categories", require("./routes/category.route"));
app.use("/products", require("./routes/product.route"));

app.listen(process.env.PORT, () => {
    console.log(`server Is Running At port ${port}`);
});
