const products = [{
    "id": 1,
    "name": "Cà phê sữa đá",
    "price": 35000,
    "desc": "Đậm đà, thơm ngon, đúng vị Việt.",
    "image": "item-01.jpg"
}, {
    "id": 2,
    "name": "Matcha Latte",
    "price": 55000,
    "desc": "Vị trà xanh thanh mát, béo nhẹ.",
    "image": "item-02.jpg"
}, {
    "id": 3,
    "name": "Bánh Tiramisu",
    "price": 65000,
    "desc": "Mềm mịn, hương vị Ý đặc trưng.",
    "image": "item-03.jpg"
}];
const catalog = document.querySelector("#productList");
const cartItems = document.querySelector("#cartItems");
const emptyCart = document.querySelector("#emptyCart");
const cartCount = document.querySelector("#cartCount");
const cartTotal = document.querySelector("#cartTotal");
const formStatus = document.querySelector("#formStatus");
let cart = JSON.parse(localStorage.getItem("bean-brew-cart") || "[]");
function money(n) {
    return new Intl.NumberFormat("vi-VN").format(n) + " đ";
}
function renderCatalog() {
    catalog.replaceChildren(...products.map(p => {
        const col = document.createElement("div");
        col.className = "col";
        col.innerHTML = `
            <article class="card product-card">
                <img class="product-art" src="assets/images/${p.image}" alt="${p.name}">
                <div class="card-body d-flex flex-column">
                    <h3 class="h5"></h3>
                    <p class="text-secondary small"></p>
                    <p class="price"></p>
                    <button type="button" class="btn btn-coffee w-100 add">+ Thêm vào giỏ</button>
                </div>
            </article>
        `;
        col.querySelector("h3").textContent = p.name;
        col.querySelector("p.text-secondary").textContent = p.desc;
        col.querySelector(".price").textContent = money(p.price);
        col.querySelector(".add").onclick = () => add(p);
        return col;
    }));
}
function updateCart() {
    cartCount.textContent = cart.reduce((s, p) => s + p.qty, 0);
    cartTotal.textContent = money(cart.reduce((s, p) => s + p.price * p.qty, 0));
    if (emptyCart) {
    emptyCart.classList.toggle("d-none", cart.length > 0);
    }
    localStorage.setItem("bean-brew-cart", JSON.stringify(cart));
    cartItems.replaceChildren(...cart.map(item => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>
                <div class="d-flex align-items-center">
                    <img src="assets/images/${item.image}" alt="${item.name}" width="38" height="38" class="rounded object-fit-cover border">
                    <span>${item.name}</span>
                </div>
            </td>
            <td>${money(item.price)}</td>
           <td>
                <div class="d-inline-flex align-items-center">
                    <button type="button" class="btn btn-sm minus">&minus;</button>
                    <span class="px-2 small">${item.qty}</span>
                    <button type="button" class="btn btn-sm plus">+</button>
                </div>
            </td>
            </td>
            <td class="price">${money(item.price * item.qty)}</td>
            <td class="text-end">
                <button type="button" class="btn btn-link btn-sm remove">Xóa</button>
            </td>
        `;
        tr.querySelector(".minus").onclick = () => changeQty(item.id, -1);
        tr.querySelector(".plus").onclick = () => changeQty(item.id, 1);
        tr.querySelector(".remove").onclick = () => removeItem(item.id);
        return tr;
    }));
}
function add(p) {
    const item = cart.find(x => x.id === p.id);
    item ? item.qty++ : cart.push({ ...p, qty: 1 });
    updateCart();
}
function changeQty(id, delta) {
    const item = cart.find(x => x.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(x => x.id !== id);
    }
    updateCart();
}
function removeItem(id) {
    cart = cart.filter(x => x.id !== id);
    updateCart();
}
document.querySelector("#clearCart").onclick = () => {
    cart = [];
    updateCart();
};
document.querySelector("#checkoutForm").addEventListener("submit", e => {
    e.preventDefault();
    const f = e.currentTarget;
    if (cart.length === 0) {
        formStatus.className = "mt-2 mb-0 small";
        formStatus.textContent = "Vui lòng chọn ít nhất một món trước khi đặt hàng.";
        return;
    }
    if (!f.checkValidity()) {
        formStatus.className = "mt-2 mb-0 small";
        formStatus.textContent = "Vui lòng kiểm tra các trường bắt buộc.";
        f.classList.add("was-validated");
        return;
    }
    const totalText = cartTotal.textContent;
    formStatus.className = "mt-2 mb-0 small ";
    formStatus.textContent = `Cảm ơn ${f.elements.name.value.trim()}! Đơn hàng ${totalText}`;
    f.reset();
    f.classList.remove("was-validated");
    cart = [];
    updateCart();
});
renderCatalog();
updateCart();