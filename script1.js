const container = document.getElementById("recipeContainer");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

// Fetch recipes from TheMealDB API
async function fetchRecipes(query = "b") {
    container.innerHTML = "<p>Loading recipes...</p>";

    try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
        const data = await res.json();

        if (!data.meals) {
            container.innerHTML = `<p>No recipes found for "<b>${query}</b>". Try something else!</p>`;
            return;
        }

        displayRecipes(data.meals);
    } catch (err) {
        container.innerHTML = `<p>Error fetching recipes. Please try again later.</p>`;
    }
}

// Display recipes dynamically
function displayRecipes(meals) {
    container.innerHTML = "";

    meals.forEach(meal => {
        const recipe = document.createElement("div");
        recipe.classList.add("recipe");

        recipe.innerHTML = `
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <div class="recipe-header">${meal.strMeal}</div>
            <div class="recipe-content">
                <div class="ingredients">
                    <h4>Ingredients:</h4>
                    <ul>
                        ${getIngredients(meal).map(ing => `<li>${ing}</li>`).join("")}
                    </ul>
                </div>
                <div class="instructions">
                    <h4>Steps:</h4>
                    <p>${meal.strInstructions}</p>
                </div>
            </div>
        `;

        container.appendChild(recipe);

        // Add event listener for expand/collapse
        const header = recipe.querySelector(".recipe-header");
        const content = recipe.querySelector(".recipe-content");
        header.addEventListener("click", () => {
            content.classList.toggle("active");
        });
    });
}

// Extract ingredients from meal data
function getIngredients(meal) {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        if (ingredient && ingredient.trim()) {
            ingredients.push(`${measure} ${ingredient}`);
        }
    }
    return ingredients;
}

// Search functionality
searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim();
    if (query) fetchRecipes(query);
});

// Default recipes on page load
fetchRecipes("biryani");
