var barIcon = document.getElementById("bar-icon");
var closeIcon = document.getElementById("close-icon");
var sidebar = document.querySelector(".sidebar-container");

barIcon.addEventListener("click", function () {
  sidebar.classList.toggle("open");
  closeIcon.classList.remove("d-none");
  barIcon.classList.add("d-none");
});

closeIcon.addEventListener("click", function () {
  sidebar.classList.toggle("open");
  barIcon.classList.remove("d-none");
  closeIcon.classList.add("d-none");
});

var allMeals = [];
async function getMeals(meal = "") {
  var response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${meal}`
  );
  var data = await response.json();
  allMeals = data.meals;
  document.getElementById("loading-screen").classList.add("hidden");
  if (document.querySelector(".meals")) showMeals();
  if (document.querySelector(".areas")) getAllAreas();
  if (document.querySelector(".categories")) getAllCategories();
  if (document.querySelector(".ingredients")) getAllIngredients();
}
getMeals();

function showMeals() {
  box = "";
  for (var i = 0; i < allMeals.length; i++) {
    box += `<div class="col-md-3">
          <div
            class="meal position-relative overflow-hidden rounded-2 cursor-pointe" data-index="${i}"
          >
            <img src="${allMeals[i].strMealThumb}" class="w-100" alt="meal" />
            <div
              class="meal-layer position-absolute d-flex align-items-center text-black p-2"
            >
              <h3 >${allMeals[i].strMeal}</h3>
            </div>
          </div>
        </div>`;
  }
  document.querySelector(".meals").innerHTML = box;

  document.querySelectorAll(".meal").forEach((mealElement) => {
    mealElement.addEventListener("click", async function () {
      let mealIndex = this.getAttribute("data-index");
      let mealBasic = allMeals[mealIndex];
      var response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealBasic.idMeal}`
      );
      var data = await response.json();
      var meal = data.meals[0];

      document.querySelector(".meals").classList.add("d-none");

      document.querySelector(".meal-details").classList.remove("d-none");

      displayMealDetails(meal);
    });
  });
}

function displayMealDetails(meal) {
  let ingredients = "";
  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      ingredients += `<li class="alert alert-info m-2 p-1">${
        meal[`strIngredient${i}`]
      } - ${meal[`strMeasure${i}`]}</li>`;
    }
  }
  let box = `<div class="col-md-4">
            <img src="${meal.strMealThumb}" alt="meal-details" class="w-100 rounded-2"/>
            <h2 class="text-white">${meal.strMeal}</h2>
          </div>
          <div class="col-md-8">
            <h2 class="text-white">Instructions</h2>
            <p class="text-white">${meal.strInstructions}</p>
            <h3 class="text-white"><span>Area : </span>${meal.strArea}</h3>
            <h3 class="text-white"><span>Category : </span>${meal.strCategory}</h3>
            <h3 class="text-white">Rescipes : </h3>
            <ul class="list-unstyled d-flex g-3 flex-wrap">${ingredients}</ul>
            <h3 class="text-white">Tags : </h3>
            <a class="btn btn-success" target="_blank" href="${meal.strSource}">Source</a>
            <a class="btn btn-danger" target="_blank" href="${meal.strYoutube}">YouTube</a>
          </div>`;

  document.querySelector(".meal-details").innerHTML = box;
}

var searchInput = document.getElementById("name-search-input");
function searchByMealName() {
  var mealName = searchInput.value;
  getMeals(mealName);
}
if (searchInput != null) {
  searchInput.addEventListener("keyup", searchByMealName);
}

async function getLetters(letter = "") {
  var response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
  );
  var data = await response.json();
  allMeals = data.meals;
  showMeals();
}
var letterSearchInput = document.getElementById("letter-search-input");
function searchByFirstLetter() {
  let firstLetter = letterSearchInput.value.trim();

  if (firstLetter.length > 1) return;

  if (firstLetter.length == 1) {
    getLetters(firstLetter);
  }
}

if (letterSearchInput != null) {
  letterSearchInput.addEventListener("keyup", searchByFirstLetter);
}
allCategories = [];
async function getAllCategories() {
  var response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/categories.php`
  );
  var data = await response.json();
  allCategories = data.categories;
  showCategories();
}

function showCategories() {
  box = "";
  for (var i = 0; i < allCategories.length; i++) {
    box += `<div class="col-md-3">
          <div
            class="meal position-relative overflow-hidden rounded-2 cursor-pointer"
            data-category="${allCategories[i].strCategory}"
          >
            <img class="w-100" alt="category" src="${
              allCategories[i].strCategoryThumb
            }" />
            <div
              class="meal-layer position-absolute d-flex flex-column justify-content-start text-start p-2"
            >
            <h3 class="text-black text-center fw-bold">${
              allCategories[i].strCategory
            }</h3>
            <p class="text-black text-center">${allCategories[
              i
            ].strCategoryDescription.substring(0, 135)}</p>
            </div>
            
          </div>
        </div>`;
  }
  document.querySelector(".categories").innerHTML = box;

  document.querySelectorAll(".categories .meal").forEach((categoryElement) => {
    categoryElement.addEventListener("click", function () {
      let categoryName = this.getAttribute("data-category");
      document.querySelector(".categories").classList.add("d-none");
      document.querySelector(".meals").classList.remove("d-none");
      getMealsByCategory(categoryName);
    });
  });
}

async function getMealsByCategory(category) {
  var response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
  );
  var data = await response.json();
  allMeals = data.meals;
  showMeals();
}

if (document.querySelector(".ingredients")) {
  getAllIngredients();
}

async function getAllIngredients() {
  var response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/list.php?i=list`
  );
  var data = await response.json();
  allIngredients = data.meals;
  displayIngredients();
}

function displayIngredients() {
  let box = "";
  for (let i = 0; i < allIngredients.length; i++) {
    box += `<div class="col-md-3">
              <div class="rounded-2 text-center cursor-pointer ingredient-item" data-ingredient="${
                allIngredients[i].strIngredient
              }">
                <i class="fa-solid fa-drumstick-bite fa-4x text-white"></i>
                <h3 class="text-white">${allIngredients[i].strIngredient}</h3>
                <p class="text-white">${
                  allIngredients[i].strDescription
                    ? allIngredients[i].strDescription.substring(0, 110)
                    : ""
                }</p>
              </div>
            </div>`;
  }
  document.querySelector(".ingredients").innerHTML = box;

  document.querySelectorAll(".ingredient-item").forEach((item) => {
    item.addEventListener("click", function () {
      let ingredient = this.getAttribute("data-ingredient");

      document.querySelector(".ingredients").classList.add("d-none");
      document.querySelector(".meals").classList.remove("d-none");

      getMealsByIngredient(ingredient);
    });
  });
}

async function getMealsByIngredient(ingredient) {
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
  );

  let data = await response.json();
  allMeals = data.meals;
  showMeals();
}

var allAreas = [];
async function getAllAreas(area = "") {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/list.php?a=${area}`
  );
  const data = await res.json();
  allAreas = data.meals;
  showAreas();
}
function showAreas() {
  let box = "";
  for (let i = 0; i < allAreas.length; i++) {
    box += `<div class="col-md-3">
              <div class="rounded-2 text-center cursor-pointer" data-area="${allAreas[i].strArea}">
                <i class="fa-solid fa-house-laptop fa-4x text-white my-2"></i>
                <h3 class="text-white fw-bold">${allAreas[i].strArea}</h3>
              </div>
            </div>`;
  }
  document.querySelector(".areas").innerHTML = box;
  document.querySelectorAll(".areas .rounded-2").forEach((areaElement) => {
    areaElement.addEventListener("click", function () {
      let areaName = this.getAttribute("data-area");

      document.querySelector(".areas").classList.add("d-none");
      document.querySelector(".meals").classList.remove("d-none");

      getMealsByArea(areaName);
    });
  });
}
async function getMealsByArea(area) {
  var response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
  );
  var data = await response.json();
  allMeals = data.meals;
  showMeals();
}

// Get input elements
var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var phoneInput = document.getElementById("phone");
var ageInput = document.getElementById("age");
var passwordInput = document.getElementById("password");
var repasswordInput = document.getElementById("repassword");
var submitBtn = document.getElementById("submitBtn");

// Get alert elements
var alertName = document.querySelector(".alertName");
var alertEmail = document.querySelector(".alertEmail");
var alertPhone = document.querySelector(".alertPhone");
var alertAge = document.querySelector(".alertAge");
var alertPassword = document.querySelector(".alertPassword");
var alertRRepassword = document.querySelector(".alertRRepassword");

// Validation functions
function validateName() {
  var nameRegex = /^[A-Za-z\s]+$/;
  if (nameRegex.test(nameInput.value.trim())) {
    alertName.classList.add("d-none");
    alertName.classList.remove("d-block");
    return true;
  } else {
    alertName.classList.remove("d-none");
    alertName.classList.add("d-block");
    return false;
  }
}

function validateEmail() {
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailRegex.test(emailInput.value.trim())) {
    alertEmail.classList.add("d-none");
    alertEmail.classList.remove("d-block");
    return true;
  } else {
    alertEmail.classList.remove("d-none");
    alertEmail.classList.add("d-block");
    return false;
  }
}

function validatePhone() {
  var phoneRegex = /^01[0-9]{9}$/;
  if (phoneRegex.test(phoneInput.value.trim())) {
    alertPhone.classList.add("d-none");
    alertPhone.classList.remove("d-block");
    return true;
  } else {
    alertPhone.classList.remove("d-none");
    alertPhone.classList.add("d-block");
    return false;
  }
}

function validateAge() {
  var ageRegex = /^(?:1[89]|[2-9]\d)$/; // 18-99
  if (ageRegex.test(ageInput.value.trim())) {
    alertAge.classList.add("d-none");
    alertAge.classList.remove("d-block");
    return true;
  } else {
    alertAge.classList.remove("d-none");
    alertAge.classList.add("d-block");
    return false;
  }
}

function validatePassword() {
  var passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/; // Min 8 chars, 1 letter + 1 number
  if (passwordRegex.test(passwordInput.value)) {
    alertPassword.classList.add("d-none");
    alertPassword.classList.remove("d-block");
    return true;
  } else {
    alertPassword.classList.remove("d-none");
    alertPassword.classList.add("d-block");
    return false;
  }
}

function validateRepassword() {
  if (
    repasswordInput.value === passwordInput.value &&
    repasswordInput.value !== ""
  ) {
    alertRRepassword.classList.add("d-none");
    alertRRepassword.classList.remove("d-block");
    return true;
  } else {
    alertRRepassword.classList.remove("d-none");
    alertRRepassword.classList.add("d-block");
    return false;
  }
}

// Toggle submit button
function toggleSubmit() {
  if (
    validateName() &&
    validateEmail() &&
    validatePhone() &&
    validateAge() &&
    validatePassword() &&
    validateRepassword()
  ) {
    submitBtn.classList.remove("disabled");
  } else {
    submitBtn.classList.add("disabled");
  }
}

// Add event listeners for blur
nameInput.addEventListener("input", function () {
  validateName();
  toggleSubmit();
});

emailInput.addEventListener("input", function () {
  validateEmail();
  toggleSubmit();
});

phoneInput.addEventListener("input", function () {
  validatePhone();
  toggleSubmit();
});

ageInput.addEventListener("input", function () {
  validateAge();
  toggleSubmit();
});

passwordInput.addEventListener("input", function () {
  validatePassword();
  toggleSubmit();
});

repasswordInput.addEventListener("input", function () {
  validateRepassword();
  toggleSubmit();
});
