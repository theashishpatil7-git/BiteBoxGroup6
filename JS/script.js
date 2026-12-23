
function addToCart(button) {

    let card = button.closest(".menu-card");

    // Getting food details from card
    let name = card.querySelector("h3").innerText;
    let price = Number(card.querySelector(".price").innerText.replace(/[^\d.]/g, ""));
    let image = card.querySelector("img").getAttribute("src");
    let description = card.querySelector("p").innerText;

    // Get existing cart from localStorage
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existingItem;

    for (let i = 0; i < cart.length; i++) {
        if (cart[i] && cart[i].name === name) {
            existingItem = cart[i];
            break;
        }
    }

    if (existingItem) {
        existingItem.quantity++;
    } else {

        let foodItem = {
            name: name,
            price: price,
            image: image,
            description: description,
            quantity: 1
        };

        cart.push(foodItem);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Item Added To Cart");

}


function displayCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cardContainer = document.querySelector(".cart-grid");

    let subtotal = 0;

    if (!cardContainer) {
        return { cart: cart, subtotal: subtotal };
    }

    cardContainer.innerHTML = "";

    if (cart.length === 0) {

        cardContainer.innerHTML = "<h3>Your Cart is Empty</h3>";

    } else {

        for (let i = 0; i < cart.length; i++) {

            subtotal += cart[i].price * cart[i].quantity;

            // Create food card
            let card = document.createElement("article");

            card.className = "cart-card";

            card.innerHTML = `
                <img src="${cart[i].image}" alt="${cart[i].name}" height="300" width="300">

                <h2>${cart[i].name}</h2>

                <p>${cart[i].description}</p>

                <p>Price: ${cart[i].price}</p>

                <p>Quantity: ${cart[i].quantity}</p>

                <p>Total: ${cart[i].price * cart[i].quantity}</p>

                <button onclick="removeItem(${i})">Remove</button>
            `;

            cardContainer.appendChild(card);
        }

        cardContainer.innerHTML += `<h3>Subtotal: ${subtotal}</h3>`;
    }

    return { cart: cart, subtotal: subtotal };
}


function removeItem(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}


document.addEventListener("DOMContentLoaded", function () {

    // Render cart items and get subtotal
    let result = displayCart();
    let cart = result.cart;
    let subtotal = result.subtotal;

    // Set default delivery charges
    let delivery = 0;

    // Check delivery charges
    if (cart.length > 0 && subtotal <= 199) {
        delivery = 40;
    }

    // Calculate taxes (5%)
    let taxes = (subtotal * 5) / 100;

    // Discount
    let discount = 0;

    // Calculate final total
    let total = subtotal + delivery + taxes - discount;

    // Display all calculations
    if (document.getElementById("subtotal")) {
        document.getElementById("subtotal").innerText = "Rs." + subtotal.toFixed(2);
        document.getElementById("delivery").innerText = "Rs." + delivery.toFixed(2);
        document.getElementById("taxes").innerText = "Rs." + taxes.toFixed(2);
        document.getElementById("discount").innerText = "Rs." + discount.toFixed(2);
        document.getElementById("total").innerText = "Rs." + total.toFixed(2);
    }

});
