
console.log("NaijaBites is ready!");

let allFoods = [];

let favorites = JSON.parse(localStorage.getItem("naijaFavorites")) || [];


// ======================================
// FOOD IMAGE COLLECTION
// ======================================

let foodImages = {

    "Jollof Rice": "https://commons.wikimedia.org/wiki/Special:FilePath/Jollof_rice_and_Dodo.jpg?width=600",
    "Egusi Soup": "https://commons.wikimedia.org/wiki/Special:FilePath/Egusi_soup_with_pounded_yam_and_assorted_meats.jpg?width=600",
    "Pounded Yam": "https://commons.wikimedia.org/wiki/Special:FilePath/Egusi_soup_with_pounded_yam_and_assorted_meats.jpg?width=600",
    "Suya": "https://commons.wikimedia.org/wiki/Special:FilePath/Suya_with_pepper_sauce.jpg?width=600",
    "Akara": "https://commons.wikimedia.org/wiki/Special:FilePath/Beans_Ball-Akara.jpg?width=600",
    "Moi Moi": "https://commons.wikimedia.org/wiki/Special:FilePath/Moi-moi_with_stew.jpg?width=600",
    "Fried Rice": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5YaadT1eAdcJNHbQHPX_auMahYVZJp4zcX4tuvKzPqg&s=10",
    "Pepper Soup": "https://commons.wikimedia.org/wiki/Special:FilePath/Spicy_Goat_meat_pepper_soup.jpg?width=600",
    "Amala": "https://commons.wikimedia.org/wiki/Special:FilePath/Amala_and_ewedu_with_gbegiri_soup.jpg?width=600",
    "Boli (Roasted Plantain)": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp-6wtfGCsxINKbwbc9Zve2fdjaBjKRFlmkS4AQKxRJg&s=10",
    "Ofada Rice": "https://commons.wikimedia.org/wiki/Special:FilePath/Ofada_Rice_and_stew_on_leaf.jpg?width=600",
    "Puff Puff": "https://commons.wikimedia.org/wiki/Special:FilePath/Nigerian-puff-puff-recipe_cropped.jpg?width=600",
    "Afang Soup": "https://commons.wikimedia.org/wiki/Special:FilePath/Afang_soup_and_pounded_yam_01.jpg?width=600",
    "Ewa Agoyin": "https://commons.wikimedia.org/wiki/Special:FilePath/Ewa_agoyin_and_bread.jpg?width=600",
    "Gizdodo": "https://commons.wikimedia.org/wiki/Special:FilePath/Peppered_gizzards.jpg?width=600",
    "Asaro (Yam Porridge)": "https://commons.wikimedia.org/wiki/Special:FilePath/Asaro_Yam_porridge.jpg",
    "Efo Riro": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUNTzwFcZeg4nAH_lw7Iu5XjYtAolE62RCHXx9cyNgUg&s=10",
    "Edikang Ikong": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMZkNgCMpEpPj1kOtiEwIt2I0KBCC45yca2WGbbpV3zA&s=10",
    "Tuwo Shinkafa": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL6K6cgV3fz4KmFHtdw4GugHL3xjjj6_MY1j_kQhlCNQ&s=10",
    "Oha Soup": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4a2DBBNI6ttNYMmnGwUDU0Kv1qQSgOhWl1uK385E-mA&s=10",
    "Chin Chin": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU7buymLwcNgqeNfl-8NxVQ_rqx2-5j4vj58JBVvxy4A&s=10",
    "Nkwobi": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEVdEodmgfmrso-Iq8QaRdJeMawS5AvNCq_CF_HVcyfA&s=10",
    "Okro Soup": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQszZlgKrX7TgowUk8bwz575_ccfae3w-hKPkg_WkJFaw&s=10",
    "Banga Soup": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaqL_LOl8v7Vda1Yqt_9IbAA0zaL3rLMtX3meb8UCItQ&s=10",
    "Masa": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLUqabfhka7_-jV6eTflf0xCoYuKLJWNNQpEobVQMRPw&s=10",
    "Abacha (African Salad)": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5FhyGXNELPJkIg4kSy-WsiAKJdfw3ymPIzjgt0RjHDQ&s=10",
    "Ofensala (White Soup)": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKeNW6XB7wb7FzJJ8Gmu5Jpdh8SqB3KqKzVLTzEZXmDQ&s=10",
    "Dodo (Fried Plantain)": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRNlDf4R3X8cxoo_a7XcfTDR9IGkcqSWHiNEU2xlpS9g&s=10",
    "Miyan Kuka": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCLbOzVRw0WCFAZkQ0CnS_uXKzmKrc3_o3UVzSZYy_JA&s=10",
    "Yamarita (Egg-coated Yam)": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTREZOs3FfH6bktsJ73xwfYTaAYvcIMQfohqMr9g2wF5w&s=10"
};


// ======================================
// CHECK IF FOOD IS A FAVORITE
// ======================================

function isFavorite(foodId) {

    return favorites.some(function(food) {
        return food.id === foodId;
    });

}


// ======================================
// UPDATE FAVORITES COUNTER
// ======================================

function updateFavoritesCount() {

    document.getElementById("favoritesCount").textContent = favorites.length;

}


// ======================================
// SAVE FAVORITES
// ======================================

function saveFavorites() {

    localStorage.setItem("naijaFavorites", JSON.stringify(favorites));

    updateFavoritesCount();

}


// ======================================
// DISPLAY FOODS
// ======================================

function displayFoods(foods, containerId = "foodContainer") {

    let foodContainer = document.getElementById(containerId);

    foodContainer.innerHTML = "";

    if (foods.length === 0) {

        if (containerId === "favoritesContainer") {

            document.getElementById("favoritesEmpty").hidden = false;

        } else {

            foodContainer.innerHTML = `
                <p class="empty-message">
                    No foods found. Try another search or filter.
                </p>
            `;

        }

        return;
    }

    if (containerId === "favoritesContainer") {
        document.getElementById("favoritesEmpty").hidden = true;
    }

    foods.forEach(function(food) {

        let imageUrl = foodImages[food.name] ||
            "https://placehold.co/600x400/242720/F5EFE3?text=Food+Image";

        let saved = isFavorite(food.id);

        foodContainer.innerHTML += `
            <div class="food-card">

                <div class="food-image-container">

                    <img
                        src="${imageUrl}"
                        alt="${food.name}"
                        class="food-image"
                    >

                    <button
                        class="favorite-heart ${saved ? "saved" : ""}"
                        onclick="toggleFavorite(${food.id})"
                        aria-label="${saved ? "Remove from favorites" : "Add to favorites"}"
                    >
                        ${saved ? "♥" : "♡"}
                    </button>

                </div>

                <div class="food-info">

                    <h3>${food.name}</h3>

                    <p>${food.description}</p>

                    <div class="food-meta">
                        <span>⏱ ${food.preparationTime}</span>
                        <span>🔥 ${food.calories} kcal</span>
                    </div>

                    <div class="food-bottom">

                        <strong>₦${Number(food.price).toLocaleString()}</strong>

                        <span>
                            ${food.isVegetarian ? "🥬 Vegetarian" : ""}
                            ${food.isSpicy ? "🌶️ Spicy" : ""}
                        </span>

                    </div>

                    <button
                        class="view-details-btn"
                        onclick="showFoodDetails(${food.id})"
                    >
                        View Details →
                    </button>

                </div>

            </div>
        `;

    });

}


// ======================================
// FOOD DETAILS MODAL
// ======================================

function showFoodDetails(foodId) {

    let selectedFood = allFoods.find(function(food) {
        return food.id === foodId;
    });

    if (!selectedFood) return;

    let imageUrl = foodImages[selectedFood.name] ||
        "https://placehold.co/600x400/242720/F5EFE3?text=Food+Image";

    let ingredients = selectedFood.ingredients || [];

    let modalDetails = document.getElementById("modalDetails");

    modalDetails.innerHTML = `

        <img
            src="${imageUrl}"
            alt="${selectedFood.name}"
            class="modal-image"
        >

        <p class="section-label">DISCOVER NIGERIAN CUISINE</p>

        <h2>${selectedFood.name}</h2>

        <p>${selectedFood.description}</p>

        <div class="modal-info">

            <p><strong>Category:</strong> ${selectedFood.category || "Not available"}</p>

            <p><strong>Region:</strong> ${selectedFood.region || "Not available"}</p>

            <p><strong>Preparation Time:</strong> ${selectedFood.preparationTime || "Not available"}</p>

            <p><strong>Difficulty:</strong> ${selectedFood.difficulty || "Not available"}</p>

            <p><strong>Calories:</strong> ${selectedFood.calories ?? "Not available"} kcal</p>

            <p><strong>Price:</strong> ₦${Number(selectedFood.price || 0).toLocaleString()}</p>

            <p><strong>Serving Size:</strong> ${selectedFood.servingSize || "Not available"}</p>

            <p><strong>Vegetarian:</strong> ${selectedFood.isVegetarian ? "Yes" : "No"}</p>

            <p><strong>Spicy:</strong> ${selectedFood.isSpicy ? "Yes" : "No"}</p>

        </div>

        <h3>Ingredients</h3>

        <ul class="ingredients-list">

            ${ingredients.length > 0
                ? ingredients.map(function(ingredient) {
                    return `<li>${ingredient}</li>`;
                }).join("")
                : "<li>Ingredients not available</li>"
            }

        </ul>

        <button
            class="modal-favorite-btn"
            onclick="toggleFavorite(${selectedFood.id}); showFoodDetails(${selectedFood.id})"
        >
            ${isFavorite(selectedFood.id)
                ? "♥ Remove from Favorites"
                : "♡ Add to Favorites"
            }
        </button>

    `;

    document.getElementById("foodModal").hidden = false;

}


// ======================================
// CLOSE FOOD DETAILS MODAL
// ======================================

function closeFoodModal() {

    document.getElementById("foodModal").hidden = true;

}

document.getElementById("closeModal").addEventListener("click", closeFoodModal);

document.getElementById("foodModal").addEventListener("click", function(event) {

    if (event.target === this) {
        closeFoodModal();
    }

});

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeFoodModal();
    }

});


// ======================================
// TOGGLE FAVORITES
// ======================================

function toggleFavorite(foodId) {

    let selectedFood = allFoods.find(function(food) {
        return food.id === foodId;
    });

    if (!selectedFood) return;

    if (isFavorite(foodId)) {

        favorites = favorites.filter(function(food) {
            return food.id !== foodId;
        });

    } else {

        favorites.push(selectedFood);

    }

    saveFavorites();

    // Refresh food cards
    applyFilters();

    // Refresh favorites page if open
    if (!document.getElementById("favoritesSection").hidden) {
        displayFoods(favorites, "favoritesContainer");
    }

}


// ======================================
// SHOW FAVORITES PAGE
// ======================================

function showFavorites() {

    document.getElementById("heroSection").hidden = true;

    document.getElementById("discoverSection").hidden = true;

    document.getElementById("favoritesSection").hidden = false;

    displayFoods(favorites, "favoritesContainer");

}


// ======================================
// SHOW DISCOVER PAGE
// ======================================

function showDiscover() {

    document.getElementById("heroSection").hidden = false;

    document.getElementById("discoverSection").hidden = false;

    document.getElementById("favoritesSection").hidden = true;

    applyFilters();

}


// ======================================
// FETCH FOODS FROM API
// ======================================

async function getFoods() {

    console.log("Fetching foods...");

    try {

        let response = await fetch("https://mongotest2026.vercel.app/api/foods");

        if (!response.ok) {
            throw new Error("Failed to fetch foods");
        }

        let data = await response.json();

        allFoods = data.data;

        // Refresh saved foods using the latest API data
        favorites = favorites.map(function(savedFood) {

            return allFoods.find(function(food) {
                return food.id === savedFood.id;
            }) || savedFood;

        });

        saveFavorites();

        document.getElementById("loading").style.display = "none";

        document.getElementById("errorMessage").hidden = true;

        populateFilters();

        displayFoods(allFoods);

        updateFavoritesCount();

    } catch (error) {

        document.getElementById("loading").style.display = "none";

        document.getElementById("errorMessage").hidden = false;

        console.log("Something went wrong:", error);

    }

}


// ======================================
// POPULATE CATEGORY AND REGION FILTERS
// ======================================

function populateFilters() {

    let categoryFilter = document.getElementById("categoryFilter");

    let regionFilter = document.getElementById("regionFilter");

    let categories = [];

    let regions = [];

    // Prevent duplicate options when retrying API
    categoryFilter.innerHTML = '<option value="">All Categories</option>';

    regionFilter.innerHTML = '<option value="">All Regions</option>';

    allFoods.forEach(function(food) {

        if (!categories.includes(food.category)) {
            categories.push(food.category);
        }

        if (!regions.includes(food.region)) {
            regions.push(food.region);
        }

    });

    categories.sort();

    regions.sort();

    categories.forEach(function(category) {

        categoryFilter.innerHTML += `
            <option value="${category}">${category}</option>
        `;

    });

    regions.forEach(function(region) {

        regionFilter.innerHTML += `
            <option value="${region}">${region}</option>
        `;

    });

}


// ======================================
// APPLY SEARCH AND FILTERS
// ======================================

function applyFilters() {

    let searchTerm = document.getElementById("searchInput").value.toLowerCase();

    let category = document.getElementById("categoryFilter").value;

    let region = document.getElementById("regionFilter").value;

    let vegetarian = document.getElementById("vegetarianFilter").checked;

    let spicy = document.getElementById("spicyFilter").checked;

    let filteredFoods = allFoods.filter(function(food) {

        let matchesSearch =
            food.name.toLowerCase().includes(searchTerm) ||
            food.description.toLowerCase().includes(searchTerm);

        let matchesCategory =
            category === "" || food.category === category;

        let matchesRegion =
            region === "" || food.region === region;

        let matchesVegetarian =
            !vegetarian || food.isVegetarian === true;

        let matchesSpicy =
            !spicy || food.isSpicy === true;

        return matchesSearch &&
               matchesCategory &&
               matchesRegion &&
               matchesVegetarian &&
               matchesSpicy;

    });

    displayFoods(filteredFoods);

    // Update the number of displayed dishes
    document.getElementById("foodCount").textContent =
        `${filteredFoods.length} dishes found`;

}


// ======================================
// SEARCH AND FILTER EVENT LISTENERS
// ======================================

document.getElementById("searchInput").addEventListener("input", applyFilters);

document.getElementById("categoryFilter").addEventListener("change", applyFilters);

document.getElementById("regionFilter").addEventListener("change", applyFilters);

document.getElementById("vegetarianFilter").addEventListener("change", applyFilters);

document.getElementById("spicyFilter").addEventListener("change", applyFilters);


// ======================================
// CLEAR FILTERS
// ======================================

document.getElementById("clearFilters").addEventListener("click", function() {

    document.getElementById("searchInput").value = "";

    document.getElementById("categoryFilter").value = "";

    document.getElementById("regionFilter").value = "";

    document.getElementById("vegetarianFilter").checked = false;

    document.getElementById("spicyFilter").checked = false;

    applyFilters();

});


// ======================================
// FAVORITES BUTTON EVENTS
// ======================================
// ======================================
// CLEAR ALL FAVORITES
// ======================================

document.getElementById("clearAllFavorites").addEventListener("click", function() {

    if (favorites.length === 0) {
        alert("You have no saved favorites to clear.");
        return;
    }

    let confirmClear = confirm("Are you sure you want to remove all your favorite dishes?");

    if (confirmClear) {

        favorites = [];

        saveFavorites();

        displayFoods(favorites, "favoritesContainer");

        alert("All favorites have been cleared!");

    }

});
document.getElementById("favoritesBtn").addEventListener("click", showFavorites);

document.getElementById("backToDiscover").addEventListener("click", showDiscover);

document.getElementById("discoverBtn").addEventListener("click", function(event) {

    event.preventDefault();

    showDiscover();

});


// ======================================
// RETRY BUTTON
// ======================================

document.getElementById("retryBtn").addEventListener("click", function() {

    document.getElementById("errorMessage").hidden = true;

    document.getElementById("loading").style.display = "block";

    getFoods();

});


// ======================================
// RUN APPLICATION
// ======================================

updateFavoritesCount();

getFoods();
