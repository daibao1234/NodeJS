
const Product = require("../models/productModel");

// Chuyển giá tiền có dấu chấm thành số
function parsePrice(value) {
    if (!value) return NaN;

    const cleaned = String(value)
        .replace(/[.\s,]/g, "")
        .replace(/[^\d]/g, "");

    return cleaned ? Number(cleaned) : NaN;
}

// Hiển thị toàn bộ xe
exports.getProducts = (req, res) => {
    res.json(Product.getAllProducts());
};

// Xem chi tiết xe
exports.getProductDetail = (req, res) => {
    const product = Product.getProductById(req.params.id);

    if (!product) {
        return res.status(404).json({
            message: "Không tìm thấy xe địa hình!"
        });
    }

    res.json(product);
};

// Tìm kiếm theo tên xe hoặc hãng xe
exports.searchProducts = (req, res) => {
    const name = (req.query.name || "").trim();

    if (!name) {
        return res.json({
            message: "Hiển thị tất cả xe",
            products: Product.getAllProducts()
        });
    }

    const results = Product.searchProducts(name);

    res.json({
        message: results.length
            ? `Tìm thấy ${results.length} mẫu xe`
            : "Không tìm thấy xe phù hợp!",
        products: results
    });
};

// Lọc xe theo giá
exports.filterProducts = (req, res) => {
    const maxPrice = parsePrice(req.query.maxPrice);

    if (!Number.isFinite(maxPrice) || maxPrice <= 0) {
        return res.status(400).json({
            message: "Vui lòng nhập mức giá hợp lệ!"
        });
    }

    const results = Product.filterProducts(maxPrice);

    res.json({
        message: results.length
            ? `Tìm thấy ${results.length} xe dưới ${maxPrice.toLocaleString("vi-VN")} VNĐ`
            : "Không có xe phù hợp với mức giá này!",
        products: results
    });
};
