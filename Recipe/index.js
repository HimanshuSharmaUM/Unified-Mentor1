const API_KEY = "275d58779ccf4e22af03e792e8819fff";
const recipeListEl = document.getElementById("recipe-list");
const themeToggle = document.getElementById("theme-toggle");
const addRecipeBtn = document.getElementById("add-recipe-btn");
const addRecipeForm = document.getElementById("add-recipe-form");
const cancelRecipeBtn = document.getElementById("cancel-recipe");
const imageInput = document.getElementById("recipe-image");
const imagePreview = document.getElementById("image-preview");

// Theme management
let isDarkMode = localStorage.getItem('theme') === 'dark';

// Image upload management
let selectedImageDataUrl = null;

function handleImageUpload(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      selectedImageDataUrl = e.target.result;
      showImagePreview(selectedImageDataUrl);
    };
    reader.readAsDataURL(file);
  }
}

function showImagePreview(imageSrc) {
  imagePreview.innerHTML = `<img src="${imageSrc}" alt="Recipe preview" class="preview-image">`;
}

function clearImagePreview() {
  imagePreview.innerHTML = '<span class="preview-text">Click to upload an image</span>';
  selectedImageDataUrl = null;
}

function handleImagePreviewClick() {
  imageInput.click();
}

function initTheme() {
  if (isDarkMode) {
    document.body.classList.add('dark-theme');
    themeToggle.textContent = '☀️';
  } else {
    document.body.classList.remove('dark-theme');
    themeToggle.textContent = '🌙';
  }
}

function toggleTheme() {
  isDarkMode = !isDarkMode;
  localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  initTheme();
}

// Form management
function showAddRecipeForm() {
  addRecipeForm.classList.remove('hidden');
  addRecipeBtn.style.display = 'none';
}

function hideAddRecipeForm() {
  addRecipeForm.classList.add('hidden');
  addRecipeBtn.style.display = 'block';
  addRecipeForm.reset();
  clearImagePreview();
}

function addCustomRecipe(event) {
  event.preventDefault();
  
  if (!selectedImageDataUrl) {
    alert('Please select an image for the recipe.');
    return;
  }
  
  const formData = new FormData(event.target);
  const ingredients = formData.get('ingredients').split(',').map(ing => ({
    original: ing.trim()
  }));
  
  const newRecipe = {
    id: Date.now(), // Simple ID generation
    title: formData.get('title'),
    image: selectedImageDataUrl, // Use the uploaded image data URL
    extendedIngredients: ingredients,
    sourceUrl: formData.get('sourceUrl')
  };
  
  // Add to beginning of the list
  displaySingleRecipe(newRecipe, true);
  hideAddRecipeForm();
}

// Event listeners
themeToggle.addEventListener('click', toggleTheme);
addRecipeBtn.addEventListener('click', showAddRecipeForm);
cancelRecipeBtn.addEventListener('click', hideAddRecipeForm);
addRecipeForm.addEventListener('submit', addCustomRecipe);
imageInput.addEventListener('change', handleImageUpload);
imagePreview.addEventListener('click', handleImagePreviewClick);

function displaySingleRecipe(recipe, prepend = false) {
  const recipeItemEl = document.createElement("li");
  recipeItemEl.classList.add("recipe-item");
  
  const recipeImageEl = document.createElement("img");
  recipeImageEl.src = recipe.image;
  recipeImageEl.alt = "recipe image";

  const recipeTitleEl = document.createElement("h2");
  recipeTitleEl.innerText = recipe.title;

  const recipeIngredientsEl = document.createElement("p");
  recipeIngredientsEl.innerHTML = `
      <strong>Ingredients:</strong> ${recipe.extendedIngredients
        .map((ingredient) => ingredient.original)
        .join(", ")}
  `;

  const recipeLinkEl = document.createElement("a");
  recipeLinkEl.href = recipe.sourceUrl;
  recipeLinkEl.innerText = "View Recipe";
  recipeLinkEl.target = "_blank";

  recipeItemEl.appendChild(recipeImageEl);
  recipeItemEl.appendChild(recipeTitleEl);
  recipeItemEl.appendChild(recipeIngredientsEl);
  recipeItemEl.appendChild(recipeLinkEl);
  
  if (prepend) {
    recipeListEl.insertBefore(recipeItemEl, recipeListEl.firstChild);
  } else {
    recipeListEl.appendChild(recipeItemEl);
  }
}

function displayRecipes(recipes) {
  recipeListEl.innerHTML = "";
  recipes.forEach((recipe) => {
    displaySingleRecipe(recipe);
  });
}

async function getRecipes() {
  const response = await fetch(
    `https://api.spoonacular.com/recipes/random?number=10&apiKey=${API_KEY}`
  );

  const data = await response.json();

  return data.recipes;
}

async function init() {
  initTheme();
  const recipes = await getRecipes();
  displayRecipes(recipes);
}

init();
