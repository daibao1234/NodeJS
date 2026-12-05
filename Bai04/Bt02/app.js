const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const productRoutes = require("./routes/productRoutes");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/css", express.static(path.join(__dirname, "public/css")));
app.use("/js", express.static(path.join(__dirname, "public/js")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views/products.html"));
});

app.get("/products/:id", (req, res) => {
    res.sendFile(path.join(__dirname, "views/detail.html"));
});

app.use("/api", productRoutes);

app.use((req, res) => {
    res.status(404).send("404 - Không tìm thấy trang!");
});

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});