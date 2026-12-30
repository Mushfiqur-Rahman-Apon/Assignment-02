
const API_URL = "https://www.thecocktaildb.com/api/json/v1/1/";

// HTML Elements
const drinkContainer = document.getElementById("drinkContainer");

const searchInput = document.getElementById("searchInput");

const searchBtn = document.getElementById("searchBtn");

const groupContainer = document.getElementById("groupContainer");

const drinkCount = document.getElementById("drinkCount");

const detailsModal = document.getElementById("detailsModal");

const modalBody = document.getElementById("modalBody");

const closeModal = document.getElementById("closeModal");


// Store Group Drinks
let groupDrinks = [];


// Question 1: Load Default 10 Drinks

async function loadDefaultDrinks() {

    try {

        const response = await fetch(
            API_URL + "search.php?f=a"
        );

        const data = await response.json();

        if (data.drinks) {

            displayDrinks(data.drinks.slice(0, 10));

        } else {

            drinkContainer.innerHTML = "No drinks found!";

        }

    } catch (error) {

        drinkContainer.innerHTML = "Something went wrong!";

        console.log(error);

    }

}


// Question 2: Search Drinks

async function searchDrinks() {

    const searchValue = searchInput.value.trim();

    if (searchValue === "") {

        alert("Please enter a drink name!");

        return;

    }

    drinkContainer.innerHTML = "Searching...";

    try {

        const response = await fetch(
            API_URL + "search.php?s=" + encodeURIComponent(searchValue)
        );

        const data = await response.json();

        if (data.drinks) {

            displayDrinks(data.drinks);

        } else {

            drinkContainer.innerHTML =
                "<h3>No Drinks Found!</h3>";

        }

    } catch (error) {

        drinkContainer.innerHTML =
            "<h3>Something went wrong!</h3>";

    }

}


// Question 3: Display Drink Cards

function displayDrinks(drinks) {

    drinkContainer.innerHTML = "";

    drinks.forEach(drink => {

        const card = document.createElement("div");

        card.className = "drink-card";

        card.innerHTML = `

            <img src="${drink.strDrinkThumb}"
            alt="${drink.strDrink}">

            <div class="drink-info">

                <h3>${drink.strDrink}</h3>

                <p>
                    <strong>Category:</strong>
                    ${drink.strCategory || "Unknown"}
                </p>

                <p>
                    ${(
                        drink.strInstructions || "No instructions available"
                    ).slice(0, 15)}...
                </p>

                <div class="card-buttons">

                    <button class="add-btn">
                        Add to Group
                    </button>

                    <button class="details-btn">
                        Details
                    </button>

                </div>

            </div>

        `;

        // Add to Group Button

        card.querySelector(".add-btn").addEventListener(
            "click",
            () => addToGroup(drink)
        );

        // Details Button

        card.querySelector(".details-btn").addEventListener(
            "click",
            () => showDetails(drink.idDrink)
        );

        drinkContainer.appendChild(card);

    });

}


// Question 5 & 6: Add Drinks to Group

function addToGroup(drink) {

    // Check Duplicate
    const alreadyAdded = groupDrinks.some(
        item => item.idDrink === drink.idDrink
    );

    if (alreadyAdded) {

        alert("This drink is already added!");

        return;

    }

    // Maximum 7 Drinks

    if (groupDrinks.length >= 7) {

        alert("You cannot add more than 7 drinks!");

        return;

    }

    groupDrinks.push(drink);

    displayGroup();

}


// Display Group Drinks

function displayGroup() {

    groupContainer.innerHTML = "";

    drinkCount.innerText = groupDrinks.length;

    if (groupDrinks.length === 0) {

        groupContainer.innerHTML =
            "<p>No drinks added yet.</p>";

        return;

    }

    groupDrinks.forEach((drink, index) => {

        const item = document.createElement("div");

        item.className = "group-item";

        item.innerHTML = `

            <strong>${index + 1}.</strong>

            ${drink.strDrink}

        `;

        groupContainer.appendChild(item);

    });

}


// Question 7: Drink Details Modal

async function showDetails(id) {

    detailsModal.style.display = "flex";

    modalBody.innerHTML = "Loading details...";

    try {

        const response = await fetch(
            API_URL + "lookup.php?i=" + id
        );

        const data = await response.json();

        if (!data.drinks) {

            modalBody.innerHTML = "Details not found!";

            return;

        }

        const drink = data.drinks[0];

        modalBody.innerHTML = `

            <img src="${drink.strDrinkThumb}"
            alt="${drink.strDrink}">

            <h2>${drink.strDrink}</h2>

            <p>
                <strong>Category:</strong>
                ${drink.strCategory || "N/A"}
            </p>

            <p>
                <strong>Alcoholic:</strong>
                ${drink.strAlcoholic || "N/A"}
            </p>

            <p>
                <strong>Glass:</strong>
                ${drink.strGlass || "N/A"}
            </p>

            <p>
                <strong>Instructions:</strong>
                ${drink.strInstructions || "N/A"}
            </p>

            <p>
                <strong>Ingredient 1:</strong>
                ${drink.strIngredient1 || "N/A"}
            </p>

            <p>
                <strong>Ingredient 2:</strong>
                ${drink.strIngredient2 || "N/A"}
            </p>

        `;

    } catch (error) {

        modalBody.innerHTML = "Failed to load details!";

    }

}


// Close Modal

closeModal.addEventListener("click", () => {

    detailsModal.style.display = "none";

});


// Close Modal Outside Click

detailsModal.addEventListener("click", (event) => {

    if (event.target === detailsModal) {

        detailsModal.style.display = "none";

    }

});


// Search Button Event

searchBtn.addEventListener("click", searchDrinks);


// Enter Key Search

searchInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        searchDrinks();

    }

});


// Website Load

loadDefaultDrinks();
