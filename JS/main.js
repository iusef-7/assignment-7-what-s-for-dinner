var meals = [
  {
    name: "Honey Garlic Salmon",
    description: "Sweet and savory glazed salmon fillets with garlic and soy",
    image: "./images/avatar-4.jpg",
    rating: "4.7",
    reviews: "(267 reviews)",
    prepTime: 10,
    cookTime: 15,
    servings: "2 people",
    level: "Easy",
    category: "Asian",
    ingredients: [
      "2 salmon fillets (6oz each)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for garnish",
      "Green onions, sliced"
    ],
    instructions: [
      "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
      "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
      "Heat olive oil in a large skillet over medium-high heat.",
      "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes.",
      "Flip salmon and pour honey garlic sauce over the top. Cook for another 3-4 minutes until glazed."
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "35g",
      carbs: "28g",
      fat: "14g",
      fiber: "0g",
      sodium: "720mg"
    },
    tips: [
      "Don't overcook salmon - it should be slightly pink in the center",
      "Use wild-caught salmon for best flavor and nutrition",
      "Let the sauce caramelize slightly for deeper flavor",
      "Pair with steamed broccoli or asparagus for a complete meal"
    ]
  },
  {
    name: "Margherita Pizza",
    description: "Classic wood-fired style pizza with fresh mozzarella, tomatoes, and basil",
    image: "./images/avatar-4.jpg",
    rating: "4.8",
    reviews: "(312 reviews)",
    prepTime: 25,
    cookTime: 30,
    servings: "4 people",
    level: "Intermediate",
    category: "Italian",
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping"
    ],
    instructions: [
      "Preheat your oven to the highest setting and warm up the baking tray.",
      "Stretch the pizza dough evenly on parchment paper and spread crushed tomatoes with garlic.",
      "Add torn fresh mozzarella and drizzle with olive oil.",
      "Bake until the crust is golden and bubbly, then top with fresh basil and parmesan."
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "18g",
      carbs: "58g",
      fat: "20g",
      fiber: "4g",
      sodium: "540mg"
    },
    tips: [
      "Let the dough rest at room temperature for 20 minutes before stretching",
      "Drain excess liquid from fresh mozzarella so the center stays crisp",
      "Add fresh basil right after baking so it stays vibrant"
    ]
  },
  {
    name: "French Onion Soup",
    description: "Rich beef broth with caramelized onions and melted cheese",
    image: "./images/avatar-4.jpg",
    rating: "4.9",
    reviews: "(418 reviews)",
    prepTime: 20,
    cookTime: 40,
    servings: "4 people",
    level: "Intermediate",
    category: "Mediterranean",
    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyere cheese, grated"
    ],
    instructions: [
      "Melt butter in a heavy pot and cook thinly sliced onions slowly until deeply caramelized.",
      "Deglaze the pot with white wine and scrape up the browned bits.",
      "Add beef broth, bay leaves, and thyme, then simmer for 25 minutes.",
      "Ladle into oven-safe bowls, top with toasted baguette slices and Gruyere, and broil until bubbly."
    ],
    nutrition: {
      calories: "430 kcal",
      protein: "19g",
      carbs: "34g",
      fat: "22g",
      fiber: "5g",
      sodium: "860mg"
    },
    tips: [
      "Take your time caramelizing the onions over medium-low heat for sweet depth",
      "Toast the baguette slices lightly before placing them on the soup",
      "Watch closely under the broiler so the cheese melts without burning"
    ]
  },
  {
    name: "Mediterranean Quinoa Bowl",
    description: "Wholesome bowl with fluffy quinoa, crisp veggies, feta, and tahini",
    image: "./images/avatar-4.jpg",
    rating: "4.6",
    reviews: "(194 reviews)",
    prepTime: 15,
    cookTime: 15,
    servings: "2 people",
    level: "Easy",
    category: "Mediterranean",
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing"
    ],
    instructions: [
      "Rinse quinoa under cold water and simmer with water or broth until tender.",
      "Fluff with a fork and let it cool for a few minutes.",
      "Chop tomatoes, cucumber, red onion, and parsley.",
      "Assemble bowls with quinoa, veggies, olives, feta, and drizzle with tahini dressing."
    ],
    nutrition: {
      calories: "410 kcal",
      protein: "15g",
      carbs: "46g",
      fat: "19g",
      fiber: "8g",
      sodium: "490mg"
    },
    tips: [
      "Rinse quinoa well before cooking to remove any natural bitterness",
      "Thin tahini dressing with a splash of warm water and lemon juice for smooth drizzling"
    ]
  }
];

function chooseMeal() {
  var randomMeal = Math.floor(Math.random() * meals.length);
  return meals[randomMeal];
}

function showRandomMeal() {
  var meal = chooseMeal();
  displayMeal(meal);
}

function displayMeal(meal) {
  document.getElementById("mealName").textContent = meal.name;
  document.getElementById("mealDescription").textContent = meal.description;
  document.getElementById("mealImage").src = meal.image;
  document.getElementById("mealRating").textContent = meal.rating;
  document.getElementById("mealReviews").textContent = meal.reviews;
  document.getElementById("prepTime").textContent = meal.prepTime + " min";
  document.getElementById("cookTime").textContent = meal.cookTime + " min";
  document.getElementById("mealServings").textContent = meal.servings;
  document.getElementById("mealLevel").textContent = meal.level;
  document.getElementById("mealCategory").textContent = meal.category;

  var totalTime = meal.prepTime + meal.cookTime;
  var warningEl = document.getElementById("prepWarning");
  if (totalTime > 45) {
    warningEl.classList.remove("d-none");
    warningEl.classList.add("d-flex");
  } else {
    warningEl.classList.add("d-none");
    warningEl.classList.remove("d-flex");
  }

  var ingredientsBox = "";
  for (var i = 0; i < meal.ingredients.length; i++) {
    ingredientsBox += `
      <div class="meal-Ingredients d-flex gap-2 align-items-center mb-3">
        <span class="number">${i + 1}</span>
        <span class="text-secondary">${meal.ingredients[i]}</span>
      </div>
    `;
  }
  document.getElementById("ingredients-tab-pane").innerHTML = ingredientsBox;

  var instructionsBox = "";
  for (var j = 0; j < meal.instructions.length; j++) {
    instructionsBox += `
      <div class="cook-instractions d-flex gap-3 align-items-center mb-3">
        <span class="inst-number">${j + 1}</span>
        <span class="text-secondary">${meal.instructions[j]}</span>
      </div>
    `;
  }
  document.getElementById("instructions-tab-pane").innerHTML = instructionsBox;

  document.getElementById("nutCalories").textContent = meal.nutrition.calories;
  document.getElementById("nutProtein").textContent = meal.nutrition.protein;
  document.getElementById("nutCarbs").textContent = meal.nutrition.carbs;
  document.getElementById("nutFat").textContent = meal.nutrition.fat;
  document.getElementById("nutFiber").textContent = meal.nutrition.fiber;
  document.getElementById("nutSodium").textContent = meal.nutrition.sodium;

  var tipsBox = "";
  for (var k = 0; k < meal.tips.length; k++) {
    tipsBox += `
      <div class="bg-lightYellow p-3 rounded-3 d-flex gap-3 align-items-center tips mb-3">
        <span class="iconn"><i class="fa-solid fa-check"></i></span>
        <p class="text-secondary mb-0">${meal.tips[k]}</p>
      </div>
    `;
  }
  document.getElementById("tips-tab-pane").innerHTML = tipsBox;
}

showRandomMeal();