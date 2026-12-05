const productList = document.getElementById("productList");
const message = document.getElementById("message");

function formatPrice(price) {
    return price.toLocaleString("vi-VN") + " VNĐ";
}

function displayProducts(products) {
    if (!productList) return;

    if (!products || products.length === 0) {
        productList.innerHTML = "<h3>Không tìm thấy xe phù hợp!</h3>";
        return;
    }

    productList.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}"
                 onerror="this.src='https://placehold.co/600x400?text=Motorbike'">

            <div class="product-info">
                <span class="category">${product.category}</span>
                <h3>${product.name}</h3>
                <p>Hãng xe: ${product.brand}</p>
                <p>Động cơ: ${product.cc} CC</p>
                <h4>${formatPrice(product.price)}</h4>

                <a class="detail-btn" href="/products/${product.id}">
                    XEM CHI TIẾT
                </a>
            </div>
        </div>
    `).join("");
}

async function loadProducts() {
    try {
        const response = await fetch("/api/products");
        const products = await response.json();

        displayProducts(products);

        if (message) message.textContent = "";
        const searchInput = document.getElementById("searchInput");
        const maxPrice = document.getElementById("maxPrice");

        if (searchInput) searchInput.value = "";
        if (maxPrice) maxPrice.value = "";
    } catch (error) {
        if (productList) {
            productList.innerHTML = "<p>Lỗi tải danh sách xe!</p>";
        }
    }
}

async function searchProducts() {
    const name = document.getElementById("searchInput").value;

    try {
        const response = await fetch(
            `/api/search?name=${encodeURIComponent(name)}`
        );

        const data = await response.json();
        const products = data.products || data;

        displayProducts(products);

        if (message) message.textContent = data.message || "";
    } catch (error) {
        if (message) message.textContent = "Lỗi tìm kiếm!";
    }
}

async function filterProducts() {
    const maxPrice = document.getElementById("maxPrice").value;

    if (!maxPrice || Number(maxPrice) < 0) {
        alert("Vui lòng nhập giá tối đa hợp lệ!");
        return;
    }

    try {
        const response = await fetch(
            `/api/filter?maxPrice=${encodeURIComponent(maxPrice)}`
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        displayProducts(data.products);

        if (message) message.textContent = data.message;
    } catch (error) {
        if (message) message.textContent = "Lỗi lọc sản phẩm!";
    }
}

async function loadProductDetail() {
    const detail = document.getElementById("productDetail");

    if (!detail) return;

    const id = window.location.pathname.split("/").pop();

    try {
        const response = await fetch(`/api/products/${id}`);
        const product = await response.json();

        if (!response.ok) {
            detail.innerHTML = `<h2>${product.message}</h2>`;
            return;
        }

        detail.innerHTML = `
            <div class="detail-card">
                <img src="${product.image}" alt="${product.name}"
                     onerror="this.src='https://placehold.co/600x400?text=Motorbike'">

                <div class="detail-info">
                    <span class="category">${product.category}</span>
                    <h1>${product.name}</h1>

                    <p><strong>Mã xe:</strong> MB${product.id}</p>
                    <p><strong>Thương hiệu:</strong> ${product.brand}</p>
                    <p><strong>Dung tích:</strong> ${product.cc} CC</p>
                    <p><strong>Danh mục:</strong> ${product.category}</p>

                    <h2 class="price">${formatPrice(product.price)}</h2>

                    <h3>Mô tả sản phẩm</h3>
                    <p>${product.description}</p>

                    <a href="/" class="detail-btn">QUAY LẠI</a>
                </div>
            </div>
        `;
    } catch (error) {
        detail.innerHTML = "<h2>Không thể tải thông tin xe!</h2>";
    }
}

if (productList) {
    loadProducts();
}

if (document.getElementById("productDetail")) {
    loadProductDetail();
}