/* */
function addToCart (button){
let card = button.closest(".menu-card");
let name = card.querySelector("h3").innerText;
let price =Number(card.querySelector(".price").innerText);
let image = card.querySelector("img").getAttribute("src");
let description = card.querySelector("p").innerText;

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let existingItem;
for(let i = 0; i<cart.length; i++){
   if(cart[i] && cart[i].name === name){
    existingItem = cart[i];
    break;
   }
   }
   if(existingItem){
    existingItem.quantity++;
   }else {
    let foodItem = {
        name: name,
        price: price,
        image: image,
        desc: description,
        quantity: 1
    }
    cart.push(foodItem);
   
}
localStorage.setItem("cart", JSON.stringify(cart));
alert("Item Added To Cart");
}