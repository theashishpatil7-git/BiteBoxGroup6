let apiUrl = "https://dummyjson.com/recipes?limit=30";
let menuCardss= document.getElementById("menuCards");
let searchInputt = document.getElementById("searchinput");
let categoryFilterr = document.getElementById("categoryFilter");

let allFoods = [];

//fetch food items from api
function getFoodItems(){
//fetch returns a promise    
fetch(apiUrl) //fetch() is a built-in JavaScript function used to request data from an API.
//resolve
.then((response)=>{
    if(response.ok){
        return response.json();
    }
    else{
        console.log("something went wrong");
    }

}).then((data)=>{
    console.log(data);
    allFoods = data.recipes;
    displayFoodItems(allFoods);
//reject
//.catch() is a method used on Promises to handle errors when an asynchronous operation fails (gets rejected).
}).catch((error) =>{
    console.log("Api Error:",error);
    menuCardss.innerHTML = "<p>Unable to load food items</p>"
})
}

function getCategories(food){
    let name = food.name.toLowerCase();
    let cuisine = food.cuisine;
    let ingredients = food.ingredients.join(", ");
    //join() method in JavaScript is used to combine all elements of an array into a single string.
    //The includes() method in JavaScript is used to check whether an array or string contains a particular value or word.
    //It returns either true or false.

    
    if(name.includes("pizza")){
        return "pizza";
    }else if(name.includes("burger")){
        return "burger";
    }else if(name.includes("chicken") || name.includes("biryani")){
        return "non-veg";
    }else if(name.includes("pasta")){
        return "pasta";
    }else{
        return "other";
    }

    
}

function displayFoodItems(foods){
    menuCardss.innerHTML = "";
    if(foods.length === 0){
        menuCardss.innerHTML = "<h3>No Food Items Found</h3>";
        return;
    }
    for(let i =0; i<foods.length; i++){
        let foodObj = foods[i];
        let category = getCategories(foodObj);
        let price = 100 +(foodObj.id * 10);
        let card = `
        <div class ="menu-card" data-category = "${category}">
        <img src="${foodObj.image}" alt="${foodObj.name}">
        <h3>${foodObj.name}</h3>
        <p>${foodObj.ingredients.join(", ")}</p>
        <p>Price: <del>${price +100}</del> <span class = "price">Rs. ${price}</span></p>
        <div class ="btn">
        <a href="./orderprocessing.html"><button class="order-btn">Order Now</button></a>
        <button class= "add-btn" onclick ="addToCart(this)">Add to Cart</button>
        </div>

        </div>
        `;

        menuCardss.innerHTML += card;
    }
}

function filterFoodItems(){
    let searchValues= searchInputt.value.toLowerCase();
    let categoryValue = categoryFilterr.value.toLowerCase();  
    let filterFood = allFoods.filter((food)=>{
        let foodName = food.name.toLowerCase();
        let ingredients = food.ingredients.join(", ").toLowerCase();
        let matchSearch = foodName.includes(searchValues) || ingredients.includes(searchValues);
        let matchCategories = categoryValue === "all" || getCategories(food) === categoryValue;

        return matchSearch && matchCategories;
    });

    displayFoodItems(filterFood);
}

searchInputt.addEventListener("input",()=>{
filterFoodItems();

});

categoryFilterr.addEventListener("change", ()=>{
filterFoodItems();
});

getFoodItems();

// getFoodItems();
// function getFoodItems(){
//     console.log(allFoods)
// }
// setTimeout( 5000);
// displayFoodItems();
