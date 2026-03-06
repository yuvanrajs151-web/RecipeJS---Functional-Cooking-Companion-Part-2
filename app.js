// Recipe Data
const recipes = [

{
id:1,
title:"Classic Spaghetti Carbonara",
time:25,
difficulty:"easy",
description:"A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
category:"pasta"
},

{
id:2,
title:"Chicken Tikka Masala",
time:45,
difficulty:"medium",
description:"Tender chicken pieces in a creamy spiced tomato sauce.",
category:"curry"
},

{
id:3,
title:"Homemade Croissants",
time:180,
difficulty:"hard",
description:"Buttery flaky French pastries that require patience.",
category:"baking"
},

{
id:4,
title:"Greek Salad",
time:15,
difficulty:"easy",
description:"Fresh vegetables feta cheese and olives with olive oil.",
category:"salad"
},

{
id:5,
title:"Beef Wellington",
time:120,
difficulty:"hard",
description:"Tender beef fillet coated with mushroom duxelles.",
category:"meat"
},

{
id:6,
title:"Vegetable Stir Fry",
time:20,
difficulty:"easy",
description:"Mixed vegetables cooked quickly in savory sauce.",
category:"vegetarian"
},

{
id:7,
title:"Pad Thai",
time:30,
difficulty:"medium",
description:"Thai stir fried rice noodles with shrimp and peanuts.",
category:"noodles"
},

{
id:8,
title:"Margherita Pizza",
time:60,
difficulty:"medium",
description:"Classic Italian pizza with mozzarella tomatoes and basil.",
category:"pizza"
}

];



// STATE MANAGEMENT
let currentFilter = "all";
let currentSort = "none";



// DOM REFERENCES
const recipeContainer = document.querySelector("#recipe-container");

const filterButtons = document.querySelectorAll("[data-filter]");
const sortButtons = document.querySelectorAll("[data-sort]");



// CREATE CARD
const createRecipeCard = (recipe) => {

return `

<div class="recipe-card" data-id="${recipe.id}">

<h3>${recipe.title}</h3>

<div class="recipe-meta">

<span>⏱️ ${recipe.time} min</span>

<span class="difficulty ${recipe.difficulty}">
${recipe.difficulty}
</span>

</div>

<p>${recipe.description}</p>

</div>

`;

};



// RENDER RECIPES
const renderRecipes = (recipesToRender) => {

const html = recipesToRender
.map(createRecipeCard)
.join("");

recipeContainer.innerHTML = html;

};



// FILTER FUNCTIONS (PURE)

const filterByDifficulty = (recipes, difficulty) => {

return recipes.filter(
recipe => recipe.difficulty === difficulty
);

};

const filterByTime = (recipes, maxTime) => {

return recipes.filter(
recipe => recipe.time <= maxTime
);

};

const applyFilter = (recipes, filterType) => {

switch(filterType){

case "easy":
return filterByDifficulty(recipes,"easy");

case "medium":
return filterByDifficulty(recipes,"medium");

case "hard":
return filterByDifficulty(recipes,"hard");

case "quick":
return filterByTime(recipes,30);

default:
return recipes;

}

};



// SORT FUNCTIONS (PURE)

const sortByName = (recipes) => {

return [...recipes].sort(
(a,b)=> a.title.localeCompare(b.title)
);

};

const sortByTime = (recipes) => {

return [...recipes].sort(
(a,b)=> a.time - b.time
);

};

const applySort = (recipes, sortType) => {

switch(sortType){

case "name":
return sortByName(recipes);

case "time":
return sortByTime(recipes);

default:
return recipes;

}

};



// UPDATE DISPLAY

const updateDisplay = () => {

let result = recipes;

result = applyFilter(result,currentFilter);

result = applySort(result,currentSort);

renderRecipes(result);

console.log(
`Displaying ${result.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`
);

};



// UPDATE ACTIVE BUTTON UI

const updateActiveButtons = () => {

filterButtons.forEach(btn=>{

btn.classList.remove("active");

if(btn.dataset.filter === currentFilter){
btn.classList.add("active");
}

});

sortButtons.forEach(btn=>{

btn.classList.remove("active");

if(btn.dataset.sort === currentSort){
btn.classList.add("active");
}

});

};



// EVENT HANDLERS

const handleFilterClick = (event) => {

currentFilter = event.target.dataset.filter;

updateActiveButtons();

updateDisplay();

};

const handleSortClick = (event) => {

currentSort = event.target.dataset.sort;

updateActiveButtons();

updateDisplay();

};



// SETUP LISTENERS

const setupEventListeners = () => {

filterButtons.forEach(btn=>{
btn.addEventListener("click",handleFilterClick);
});

sortButtons.forEach(btn=>{
btn.addEventListener("click",handleSortClick);
});

};



// INITIALIZE APP

setupEventListeners();

updateDisplay();