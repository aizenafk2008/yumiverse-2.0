document.addEventListener("DOMContentLoaded", function () {
  const searchForm = document.getElementById("exploreSearchForm");
  const searchInput = document.getElementById("recipeSearch");
  const categoryButtons = document.querySelectorAll(".explore-categories button");
  const recipeGrid = document.getElementById("exploreRecipeGrid");
  const noResults = document.getElementById("exploreNoResults");
  const loadMoreButton = document.getElementById("loadMoreRecipes");
  const sortSelect = document.getElementById("recipeSort");

  // Stop safely on pages without the Explore recipe grid.
  if (!recipeGrid) {
    return;
  }

  const allRecipes = Array.from(
    recipeGrid.querySelectorAll(".explore-recipe-card")
  );

  if (allRecipes.length === 0) {
    return;
  }

  const recipeData = {
    "Authentic Chicken Biryani": { date: "2026-11-29", popularity: 95 },
    "Creamy Garlic Pasta": { date: "2026-11-27", popularity: 82 },
    "Classic Cheese Burger": { date: "2026-11-25", popularity: 90 },
    "Delicious Cream Dessert": { date: "2026-11-28", popularity: 75 },
    "Fresh Garden Salad": { date: "2026-11-26", popularity: 68 },
    "Asian Style Grilled Platter": { date: "2026-11-24", popularity: 88 }
  };

  let activeCategory = "all";
  let currentLimit = 6;
  const recipesPerLoad = 6;

  function getFilteredRecipes() {
    const searchText = searchInput
      ? searchInput.value.toLowerCase().trim()
      : "";

    const filteredRecipes = allRecipes.filter(function (card) {
      const category = card.dataset.category || "";
      const titleElement = card.querySelector("h3");
      const descriptionElement = card.querySelector("p");

      const title = titleElement
        ? titleElement.textContent.trim()
        : "";

      const description = descriptionElement
        ? descriptionElement.textContent
        : "";

      const ingredients = card.dataset.search || "";

      const searchableText = (
        title + " " + description + " " + ingredients
      ).toLowerCase();

      const matchesCategory =
        activeCategory === "all" || category === activeCategory;

      const matchesSearch = searchableText.includes(searchText);

      return matchesCategory && matchesSearch;
    });

    const sortValue = sortSelect ? sortSelect.value : "newest";

    filteredRecipes.sort(function (cardA, cardB) {
      const titleA = cardA.querySelector("h3").textContent.trim();
      const titleB = cardB.querySelector("h3").textContent.trim();

      const dataA = recipeData[titleA] || {};
      const dataB = recipeData[titleB] || {};

      if (sortValue === "popular") {
        return (dataB.popularity || 0) - (dataA.popularity || 0);
      }

      return new Date(dataB.date || 0) - new Date(dataA.date || 0);
    });

    return filteredRecipes;
  }

  function displayRecipes() {
    const recipes = getFilteredRecipes();
    const visibleRecipes = recipes.slice(0, currentLimit);

    recipeGrid.innerHTML = "";

    visibleRecipes.forEach(function (card) {
      recipeGrid.appendChild(card);
    });

    if (noResults) {
      noResults.style.display =
        recipes.length === 0 ? "block" : "none";
    }

    if (loadMoreButton) {
      loadMoreButton.style.display =
        recipes.length > currentLimit ? "inline-block" : "none";
    }
  }

  // Make recipe cards clickable.
  allRecipes.forEach(function (card) {
    card.style.cursor = "pointer";
    card.setAttribute("role", "link");
    card.setAttribute("tabindex", "0");

    card.setAttribute(
      "aria-label",
      "Open " + card.querySelector("h3").textContent.trim()
    );

    card.addEventListener("click", function (event) {
      if (event.target.closest("a, button, input, select, textarea")) {
        return;
      }

      window.location.href = "recipe.html";
    });

    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        window.location.href = "recipe.html";
      }
    });
  });

  // Search when the form is submitted.
  if (searchForm) {
    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
      currentLimit = recipesPerLoad;
      displayRecipes();
    });
  }

  // Update results while typing.
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      currentLimit = recipesPerLoad;
      displayRecipes();
    });
  }

  // Category filters.
  categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      activeCategory = button.dataset.filter || "all";

      categoryButtons.forEach(function (categoryButton) {
        categoryButton.classList.remove("selected");
      });

      button.classList.add("selected");

      currentLimit = recipesPerLoad;
      displayRecipes();
    });
  });

  // Sorting.
  if (sortSelect) {
    sortSelect.addEventListener("change", function () {
      currentLimit = recipesPerLoad;
      displayRecipes();
    });
  }

  // Load more recipes.
  if (loadMoreButton) {
    loadMoreButton.addEventListener("click", function () {
      currentLimit += recipesPerLoad;
      displayRecipes();
    });
  }

  // Display recipes when the page first loads.
  displayRecipes();
});