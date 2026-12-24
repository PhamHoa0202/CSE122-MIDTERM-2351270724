
const sanPhamList = [
    {
        id: 1,
        ten: "Cà phê sữa đá",
        gia: 35000,
        anh: "assets/images/item-01.jpg"
    },
    {
        id: 2,
        ten: "Matcha Latte",
        gia: 55000,
        anh: "assets/images/item-02.jpg"
    },
    {
        id: 3,
        ten: "Bánh Tiramisu",
        gia: 65000,
        anh: "assets/images/item-03.jpg"
    }
];

let gioHang = [
    { id: 1, soLuong: 1 },
    { id: 2, soLuong: 2 }
];

const cartCountEl = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const emptyCartEl = document.getElementById("emptyCart");
const cartTotalEl = document.getElementById("cartTotal");
const clearCartBtn = document.getElementById("clearCart");
const checkoutForm = document.getElementById("checkoutForm");
const formMessageEl = document.getElementById("formMessage");
const addButtons = document.querySelectorAll(".add-to-cart");

function dinhDangTien(soTien) {
    return soTien.toLocaleString("vi-VN") + " đ";
}

function capNhatGioHang() {
    const tongSoLuong = gioHang.reduce((tong, item) => tong + item.soLuong, 0);
    cartCountEl.textContent = tongSoLuong;

    if (gioHang.length === 0) {
        cartItemsEl.innerHTML = "";
        emptyCartEl.classList.remove("d-none");
        cartTotalEl.textContent = "0 đ";
        return;
    }

    emptyCartEl.classList.add("d-none");

    cartTotalEl.textContent = dinhDangTien(tongTien);
}
function themVaoGio(id) {
    const daCo = gioHang.find(item => item.id === id);
    if (daCo) {
        daCo.soLuong += 1;
    } else {
        gioHang.push({ id: id, soLuong: 1 });
    }
    capNhatGioHang();
}

function doiSoLuong(id, thayDoi) {
    const item = gioHang.find(i => i.id === id);
    if (!item) return;

    item.soLuong += thayDoi;
    if (item.soLuong <= 0) {
        gioHang = gioHang.filter(i => i.id !== id);
    }
    capNhatGioHang();
}

function xoaMon(id) {
    gioHang = gioHang.filter(i => i.id !== id);
    capNhatGioHang();
}

// Gắn sự kiện click cho các nút "+ Thêm vào giỏ" trong #productList
addButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const id = Number(btn.getAttribute("data-id"));
        themVaoGio(id);
    });
});

clearCartBtn.addEventListener("click", () => {
    gioHang = [];
    capNhatGioHang();
});



capNhatGioHang();