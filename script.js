document.addEventListener(“DOMContentLoaded”, function () {

// =====================================
// ELEMENTS
// =====================================

const searchForm = document.getElementById(“exploreSearchForm”);
const searchInput = document.getElementById(“recipeSearch”);

const categoryButtons = document.querySelectorAll(
“.explore-categories button”
);

const recipeGrid = document.getElementById(“exploreRecipeGrid”);
const noResults = document.getElementById(“exploreNoResults”);
const loadMoreButton = document.getElementById(“loadMoreRecipes”);
const sortSelect = document.getElementById(“recipeSort”);

if (!recipeGrid) {
return;
}

// FIX: Select the actual article elements used in explore.html.
const allRecipes = Array.from(
recipeGrid.querySelectorAll(”.explore-recipe-card”)
);

if (allRecipes.length === 0) {
return;
}

// =====================================
// DEMO RECIPE DATA
// =====================================

const recipeData = {

"Authentic Chicken Biryani": {
  date: "2026-11-29",
  popularity: 95
},
"Creamy Garlic Pasta": {
  date: "2026-11-27",
  popularity: 82
},
"Classic Cheese Burger": {
  date: "2026-11-25",
  popularity: 90
},
"Delicious Cream Dessert": {
  date: "2026-11-28",
  popularity: 75
},
"Fresh Garden Salad": {
  date: "2026-11-26",
  popularity: 68
},
"Asian Style Grilled Platter": {
  date: "2026-11-24",
  popularity: 88
}

};

// =====================================
// VARIABLES
// =====================================

let activeCategory = “all”;
let currentLimit = 6;

const recipesPerLoad = 6;

// =====================================
// MAKE RECIPE CARDS CLICKABLE
// =====================================

allRecipes.forEach(function (card) {

card.style.cursor = "pointer";
card.setAttribute("role", "link");
card.setAttribute("tabindex", "0");
const title = card.querySelector("h3").textContent.trim();
card.setAttribute(
  "aria-label",
  "View recipe: " + title
);
card.addEventListener("click", function () {
  window.location.href = "recipe.html";
});
card.addEventListener("keydown", function (event) {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    window.location.href = "recipe.html";
  }
});

});

// =====================================
// FILTER AND SORT RECIPES
// =====================================

function getFilteredRecipes() {

const searchText = searchInput
  ? searchInput.value.toLowerCase().trim()
  : "";
let recipes = allRecipes.filter(function (card) {
  const category = card.dataset.category || "";
  const title = card.querySelector("h3").textContent.trim();
  const description = card.querySelector("p").textContent;
  const ingredients = card.dataset.search || "";
  const searchableText = (
    title + " " + description + " " + ingredients
  ).toLowerCase();
  const matchesCategory =
    activeCategory === "all" ||
    category === activeCategory;
  const matchesSearch =
    searchableText.includes(searchText);
  return matchesCategory && matchesSearch;
});
// SORTING
const sortValue = sortSelect
  ? sortSelect.value
  : "newest";
recipes.sort(function (a, b) {
  const titleA = a.querySelector("h3").textContent.trim();
  const titleB = b.querySelector("h3").textContent.trim();
  const dataA = recipeData[titleA] || {};
  const dataB = recipeData[titleB] || {};
  if (sortValue === "popular") {
    return (dataB.popularity || 0) -
           (dataA.popularity || 0);
  }
  return new Date(dataB.date || 0) -
         new Date(dataA.date || 0);
});
return recipes;

}

// =====================================
// DISPLAY RECIPES
// =====================================

function displayRecipes() {

const recipes = getFilteredRecipes();
recipeGrid.innerHTML = "";
const visibleRecipes = recipes.slice(0, currentLimit);
visibleRecipes.forEach(function (card) {
  recipeGrid.appendChild(card);
});
// NO RESULTS MESSAGE
if (noResults) {
  noResults.style.display =
    recipes.length === 0 ? "block" : "none";
}
// LOAD MORE BUTTON
if (loadMoreButton) {
  loadMoreButton.style.display =
    recipes.length > currentLimit
      ? "inline-block"
      : "none";
}

}

// =====================================
// SEARCH
// =====================================

if (searchForm) {

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  currentLimit = recipesPerLoad;
  displayRecipes();
});

}

if (searchInput) {

searchInput.addEventListener("input", function () {
  currentLimit = recipesPerLoad;
  displayRecipes();
});

}

// =====================================
// CATEGORY FILTERS
// =====================================

categoryButtons.forEach(function (button) {

button.addEventListener("click", function () {
  categoryButtons.forEach(function (btn) {
    btn.classList.remove("selected");
  });
  button.classList.add("selected");
  activeCategory = button.dataset.filter;
  currentLimit = recipesPerLoad;
  displayRecipes();
});

});

// =====================================
// SORTING
// =====================================

if (sortSelect) {

sortSelect.addEventListener("change", function () {
  currentLimit = recipesPerLoad;
  displayRecipes();
});

}

// =====================================
// LOAD MORE
// =====================================

if (loadMoreButton) {

loadMoreButton.addEventListener("click", function () {
  currentLimit += recipesPerLoad;
  displayRecipes();
});

}

// =====================================
// INITIAL DISPLAY
// =====================================

displayRecipes();

});