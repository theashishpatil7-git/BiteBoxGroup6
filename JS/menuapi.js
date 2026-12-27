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
    }//reject 
    else{
        console.log("something went wrong");
    }
//resolve
}).then((data)=>{
    console.log(data);
    allFoods = data.recipes;
//reject
//.catch() is a method used on Promises to handle errors when an asynchronous operation fails (gets rejected).
}).catch((error) =>{
    console.log("Api Error:",error);
    menuCardss.innerHTML = "<p>Unable to load food items</p>"
})
}
getFoodItems();
//show data