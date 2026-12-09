
// Food details
const foods = [
    {
        name: "Cheese Pizza",
        category: "Pizza",
        price: 199,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
        description: "Delicious cheesy pizza"
    },
    {
        name: "Veg Burger",
        category: "Burger",
        price: 129,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
        description: "Fresh and tasty burger"
    },
    {
        name: "Chicken Biryani",
        category: "Biryani",
        price: 249,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600",
        description: "Traditional spicy biryani"
    },
    {
        name: "Chocolate Cake",
        category: "Dessert",
        price: 149,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
        description: "Sweet chocolate dessert"
    },
    {
        name: "Fresh Juice",
        category: "Drinks",
        price: 99,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600",
        description: "Fresh fruit juice"
    },
    {
        name: "Chicken Burger",
        category: "Burger",
        price: 179,
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=600",
        description: "Crispy chicken burger"
    }
];

let cart = [];

// Display food
function displayFood(items) {
    const container = document.getElementById("food-container");

    container.innerHTML = "";

    items.forEach((food) => {
        container.innerHTML += `
            <div class="food-card">
                <img src="${food.image}" alt="${food.name}">
                <div class="food-info">
                    <h3>${food.name}</h3>
                    <p>${food.description}</p>
                    <div class="food-bottom">
                        <span class="price">₹${food.price}</span>
                        <button class="add-btn"
                        onclick="addToCart('${food.name}')">
                            Add +
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    if (items.length === 0) {
        container.innerHTML = "<p>No food found.</p>";
    }
}

// Filter food
function filterFood(category) {
    if (category === "All") {
        displayFood(foods);
    } else {
        const result = foods.filter(
            food => food.category === category
        );

        displayFood(result);
    }
}

// Search food
function searchFood() {
    const value = document.getElementById("search")
        .value.toLowerCase();

    const result = foods.filter(food =>
        food.name.toLowerCase().includes(value)
    );

    displayFood(result);
}

// Add food to cart
function addToCart(name) {
    const food = foods.find(item => item.name === name);

    cart.push(food);

    updateCart();
}

// Update cart
function updateCart() {
    document.getElementById("cart-count").innerText =
        cart.length;

    const cartItems = document.getElementById("cart-items");

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
    } else {
        cartItems.innerHTML = cart.map((item, index) =>
            `${item.name} - ₹${item.price}
            <button onclick="removeItem(${index})">Remove</button>`
        ).join("<br>");
    }

    let total = 0;

    cart.forEach(item => {
        total += item.price;
    });

    document.getElementById("total").innerText =
        "Total: ₹" + total;
}

// Remove food
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// Show cart
function showCart() {
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
}

// Place order
function placeOrder() {
    if (cart.length === 0) {
        alert("Please add food to your cart!");
    } else {
        alert("Thank you! Your demo order is successful.");
        cart = [];
        updateCart();
    }
}

// Initial display
displayFood(foods);
updateCart();
