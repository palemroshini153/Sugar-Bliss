
const products = [
    // WAFFLES
    {name:"Chocolate Waffle",category:"Waffles",price:149,image:"photo-1562376552-0d160a2f238d"},
    {name:"Nutella Waffle",category:"Waffles",price:179,image:"photo-1562376552-0d160a2f238d"},
    {name:"Oreo Waffle",category:"Waffles",price:169,image:"photo-1575853121743-60c24f0a7502"},
    {name:"Belgian Waffle",category:"Waffles",price:199,image:"photo-1575853121743-60c24f0a7502"},

    // ICE CREAMS
    {name:"Chocolate Ice Cream",category:"Ice Creams",price:99,image:"photo-1563805042-7684c019e1cb"},
    {name:"Strawberry Ice Cream",category:"Ice Creams",price:89,image:"photo-1497034825429-c343d7c6a68f"},
    {name:"Vanilla Ice Cream",category:"Ice Creams",price:79,image:"photo-1501446529957-6226bd447c46"},
    {name:"Butterscotch Ice Cream",category:"Ice Creams",price:109,image:"photo-1563805042-7684c019e1cb"},

    // CHOCOLATES
    {name:"Dark Chocolate",category:"Chocolates",price:129,image:"photo-1548907040-4d42c5d2e4d2"},
    {name:"Milk Chocolate",category:"Chocolates",price:119,image:"photo-1511381939415-e44015466834"},
    {name:"Chocolate Truffles",category:"Chocolates",price:159,image:"photo-1606313564200-e75d5e30476c"},

    // BROWNIES
    {name:"Classic Brownie",category:"Brownies",price:119,image:"photo-1606313564200-e75d5e30476c"},
    {name:"Walnut Brownie",category:"Brownies",price:139,image:"photo-1606313564200-e75d5e30476c"},
    {name:"Sizzling Brownie",category:"Brownies",price:179,image:"photo-1564355808539-22fda35bed7e"},

    // CAKES
    {name:"Chocolate Truffle Cake",category:"Cakes",price:299,image:"photo-1578985545062-69928b1d9587"},
    {name:"Black Forest Cake",category:"Cakes",price:279,image:"photo-1578985545062-69928b1d9587"},
    {name:"Red Velvet Cake",category:"Cakes",price:319,image:"photo-1586788680434-30d324b2d46f"},
    {name:"Strawberry Cake",category:"Cakes",price:289,image:"photo-1464349095431-e9a21285b5f3"},

    // CHEESECAKES
    {name:"Oreo Cheesecake",category:"Cheesecakes",price:199,image:"photo-1533134242443-d4fd215305ad"},
    {name:"Blueberry Cheesecake",category:"Cheesecakes",price:219,image:"photo-1524351199678-941a58a3df50"},
    {name:"Strawberry Cheesecake",category:"Cheesecakes",price:209,image:"photo-1533134242443-d4fd215305ad"},

    // MILKSHAKES
    {name:"Chocolate Milkshake",category:"Milkshakes",price:149,image:"photo-1572490122747-3968b75cc699"},
    {name:"Oreo Milkshake",category:"Milkshakes",price:169,image:"photo-1572490122747-3968b75cc699"},
    {name:"Strawberry Milkshake",category:"Milkshakes",price:139,image:"photo-1579954115545-a95591f28bfc"},
    {name:"KitKat Milkshake",category:"Milkshakes",price:179,image:"photo-1572490122747-3968b75cc699"},

    // MORE TREATS
    {name:"Chocolate Donuts",category:"More Treats",price:99,image:"photo-1551024506-0bccd828d307"},
    {name:"Vanilla Cupcakes",category:"More Treats",price:89,image:"photo-1488477181946-6428a0291777"},
    {name:"Chocolate Cookies",category:"More Treats",price:79,image:"photo-1499636136210-6f4ee915583e"},
    {name:"Macarons",category:"More Treats",price:149,image:"photo-1569864358642-9d1684040f43"},
    {name:"Chocolate Pastry",category:"More Treats",price:129,image:"photo-1578985545062-69928b1d9587"},
    {name:"Chocolate Mousse",category:"More Treats",price:159,image:"photo-1579954115545-a95591f28bfc"}
];

let cart = [];
let selectedCategory = "All";

function displayProducts(list) {
    const container = document.getElementById("productList");
    const noResults = document.getElementById("noResults");

    container.innerHTML = "";
    noResults.hidden = list.length !== 0;

    list.forEach(product => {
        const index = products.indexOf(product);

        const card = document.createElement("div");
        card.className = "card";

        const img = document.createElement("img");
        img.src = `https://images.unsplash.com/${product.image}?w=500`;
        img.alt = product.name;
        img.loading = "lazy";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const category = document.createElement("p");
        category.textContent = product.category;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = `₹${product.price}`;

        const button = document.createElement("button");
        button.className = "add-btn";
        button.textContent = "Add to Cart 🛒";
        button.onclick = () => addToCart(index);

        card.append(img, name, category, price, button);
        container.appendChild(card);
    });
}

function setCategory(category, button) {
    selectedCategory = category;

    document.querySelectorAll(".categories button")
        .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");
    filterProducts();
}

function filterProducts() {
    const search = document.getElementById("search")
        .value.toLowerCase().trim();

    const filtered = products.filter(product => {
        const categoryMatch =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const searchMatch =
            product.name.toLowerCase().includes(search);

        return categoryMatch && searchMatch;
    });

    displayProducts(filtered);
}

function addToCart(index) {
    const product = products[index];
    const existing = cart.find(item => item.name === product.name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity:1});
    }

    displayCart();
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

function displayCart() {
    const container = document.getElementById("cartItems");
    container.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        container.textContent = "Your cart is waiting for something sweet! 💕";
    }

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        count += item.quantity;

        const row = document.createElement("div");
        row.className = "cart-row";

        const name = document.createElement("span");
        name.textContent = `${item.name} - ₹${item.price}`;

        const quantity = document.createElement("span");
        quantity.textContent = `Qty: ${item.quantity}`;

        const minus = document.createElement("button");
        minus.textContent = "−";
        minus.className = "remove-btn";
        minus.onclick = () => changeQuantity(index, -1);

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.className = "remove-btn";
        plus.onclick = () => changeQuantity(index, 1);

        row.append(name, minus, quantity, plus);
        container.appendChild(row);
    });

    document.getElementById("total").textContent = total;
    document.getElementById("cartCount").textContent = count;
}

function clearCart() {
    cart = [];
    displayCart();
}

displayProducts(products);
displayCart();

