
const products = [
    {
        id: 1,
        name: "KTM 450 XC-F",
        brand: "KTM",
        price: 320000000,
        cc: 450,
        category: "Cross-country",
        image: "https://images5.1000ps.net/images_bikekat/2023/1-KTM/8661-450_EXC_F/002-637867467381791982-ktm-450-exc-f.jpg",
        description: "Mẫu xe đua địa hình 450cc mạnh mẽ, được thiết kế cho các cung đường off-road tốc độ cao."
    },
    {
        id: 2,
        name: "Yamaha YZ450FX",
        brand: "Yamaha",
        price: 295000000,
        cc: 450,
        category: "Cross-country",
        image: "https://storage.kawasaki.eu/public/kawasaki.eu/en-EU/model/25KX450N_201GN1ARS00G_A.jpg",
        description: "Xe địa hình chuyên nghiệp với động cơ 450cc, phù hợp cho các giải đua cross-country."
    },
    {
        id: 3,
        name: "Honda CRF450RX",
        brand: "Honda",
        price: 310000000,
        cc: 450,
        category: "Enduro",
        image: "https://magazin.baboons.de/images/Christof_Sascha_Sonstiges/Husqvarna/2017/ENDURO/Teil_2/24074_MC51247_1200.jpg",
        description: "Mẫu xe địa hình hiệu suất cao, phù hợp với những cung đường off-road phức tạp."
    },
    {
        id: 4,
        name: "Kawasaki KX450X",
        brand: "Kawasaki",
        price: 285000000,
        cc: 450,
        category: "Cross-country",
        image: "https://media.losandes.com.ar/p/b475c569e6d16cdb72a3b918ed04461e/adjuntos/368/imagenes/100/650/0100650968/1000x0/smart/kawasaki-kx-250-2025-1.jpg",
        description: "Xe địa hình 450cc có thiết kế thể thao, phục vụ nhu cầu đua xe và khám phá địa hình."
    },
    {
        id: 5,
        name: "Beta 390 RR Race",
        brand: "Beta",
        price: 275000000,
        cc: 390,
        category: "Enduro",
        image: "https://topmxgoggles.com/wp-content/uploads/2023/08/huskyfeatured-scaled.jpg",
        description: "Xe Enduro đến từ Ý, được thiết kế cho những người yêu thích chinh phục địa hình khó."
    },
    {
        id: 6,
        name: "Honda CRF250RX",
        brand: "Honda",
        price: 235000000,
        cc: 250,
        category: "Cross-country",
        image: "https://cdn11.bigcommerce.com/s-zlony/product_images/uploaded_images/motorcycle-2129120.jpg",
        description: "Xe địa hình 250cc nhỏ gọn, linh hoạt và phù hợp với các cuộc đua địa hình."
    },
    {
        id: 7,
        name: "Kawasaki KX250X",
        brand: "Kawasaki",
        price: 220000000,
        cc: 250,
        category: "Cross-country",
        image: "https://motozona.com.ua/content/uploads/images/professional-motocross-motorcycle-rider-drives-road-track.jpg",
        description: "Mẫu xe địa hình 250cc với thiết kế thể thao, dành cho đường đua và đường mòn."
    },
    {
        id: 8,
        name: "KTM 250 XC-F",
        brand: "KTM",
        price: 260000000,
        cc: 250,
        category: "Cross-country",
        image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800",
        description: "Xe đua địa hình 250cc nổi bật với khả năng vận hành linh hoạt và thiết kế chuyên nghiệp."
    },
    {
        id: 9,
        name: "Husqvarna TE 300",
        brand: "Husqvarna",
        price: 290000000,
        cc: 293,
        category: "Enduro",
        image: "https://www.motorrad-bilder.at/slideshows/291/023327/605936_KTM_300_EXC_HARDENDURO_45DegreeFrontRight_EUROPEGLOBAL_HARDENDURO.jpg",
        description: "Mẫu xe Enduro động cơ hai thì, phù hợp với những cung đường rừng và địa hình kỹ thuật."
    },
    {
        id: 10,
        name: "KTM 450 XCF-W",
        brand: "KTM",
        price: 330000000,
        cc: 450,
        category: "Enduro",
        image: "https://press.ktm.com/Content/735083/c4212754-73ae-494c-a326-cc6c7e31ef9d/1200/2400/.jpg",
        description: "Xe địa hình Enduro 450cc được thiết kế để chinh phục các cung đường dài và địa hình khó."
    }
];

// Chuyển giá tiền về dạng số
function parsePrice(value) {
    if (typeof value === "number") {
        return value;
    }

    const cleaned = String(value || "").replace(/[^\d]/g, "");

    return cleaned ? Number(cleaned) : NaN;
}

// Lấy toàn bộ danh sách xe
function getAllProducts() {
    return products;
}

// Lấy xe theo ID
function getProductById(id) {
    return products.find(product => product.id === Number(id));
}

// Tìm kiếm theo tên xe hoặc hãng xe
function searchProducts(name) {
    const keyword = String(name || "").trim().toLowerCase();

    if (!keyword) {
        return getAllProducts();
    }

    return products.filter(product =>
        product.name.toLowerCase().includes(keyword) ||
        product.brand.toLowerCase().includes(keyword) ||
        product.category.toLowerCase().includes(keyword)
    );
}

// Lọc xe theo giá tối đa
function filterProducts(maxPrice) {
    const price = parsePrice(maxPrice);

    if (!Number.isFinite(price) || price <= 0) {
        return [];
    }

    return products
        .filter(product => product.price <= price)
        .sort((a, b) => a.price - b.price);
}

// Lọc xe theo khoảng giá
function filterProductsByRange(minPrice, maxPrice) {
    const min = parsePrice(minPrice);
    const max = parsePrice(maxPrice);

    if (!Number.isFinite(min) || !Number.isFinite(max) || min < 0 || max < min) {
        return [];
    }

    return products
        .filter(product => product.price >= min && product.price <= max)
        .sort((a, b) => a.price - b.price);
}

module.exports = {
    getAllProducts,
    getProductById,
    searchProducts,
    filterProducts,
    filterProductsByRange
};
