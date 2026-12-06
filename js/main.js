import { load } from "./plants.js";
import { setAll, getAll, findById, addPlant, updatePlant, deletePlant } from "./crud.js";
import { renderKPIs, renderList, showWeatherLoading, showWeatherResult, showWeatherError } from "./render.js";
import { validatePlant } from "./validation.js";
import { applyFilters } from "./filters.js";
import { fetchWeather } from "./weather.js";
import { getCity, setCity } from "./storage.js";

const searchInput = document.getElementById("recherche-plante");
const categorySelect = document.getElementById("filtre-categorie");
const sortSelect = document.getElementById("tri-inventaire");
const dialog = document.getElementById("plant-dialog");
const form = document.getElementById("plant-form");
const cityInput = document.getElementById("ville-recherche");

function refresh() {
  const allPlants = getAll();
  const filteredPlants = applyFilters(allPlants, searchInput.value, categorySelect.value, sortSelect.value);
  renderKPIs(allPlants);
  renderList(filteredPlants, allPlants.length);
}

searchInput.addEventListener("input", refresh);
categorySelect.addEventListener("change", refresh);
sortSelect.addEventListener("change", refresh);

async function initInventory() {
  document.getElementById("loader").classList.remove("hidden");
  document.getElementById("error-message").classList.add("hidden");
  try {
    const plants = await load();
    setAll(plants);
    refresh();
  } catch (e) {
    document.getElementById("error-text").textContent = e.message;
    document.getElementById("error-message").classList.remove("hidden"); 
  }finally {
  document.getElementById("loader").classList.add("hidden");
}
}

document.getElementById("btn-retry").addEventListener("click", initInventory);
initInventory();

function clearErrors() {
  form.querySelectorAll("span").forEach(span => span.textContent = "");
}

document.getElementById("btn-ajouter").addEventListener("click", function () {
  form.reset();
  clearErrors();
  document.getElementById("dialog-title").textContent = "Ajouter une plante";
  document.getElementById("plant-id").value = "";
  dialog.showModal();
});

document.getElementById("btn-cancel").addEventListener("click", function () {
  dialog.close();
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const data = {
    name: document.getElementById("plant-name").value.trim(),
    scientificName: document.getElementById("plant-scientific").value.trim(),
    category: document.getElementById("plant-category").value,
    exposition: document.getElementById("plant-exposition").value,
    quantity: document.getElementById("plant-quantity").value,
    price: document.getElementById("plant-price").value,
    image: document.getElementById("plant-image").value.trim()
  };

  const errors = validatePlant(data);
  clearErrors();
  if (errors.name) document.getElementById("err-name").textContent = errors.name;
  if (errors.scientificName) document.getElementById("err-scientific").textContent = errors.scientificName;
  if (errors.category) document.getElementById("err-category").textContent = errors.category;
  if (errors.exposition) document.getElementById("err-exposition").textContent = errors.exposition;
  if (errors.quantity) document.getElementById("err-quantity").textContent = errors.quantity;
  if (errors.price) document.getElementById("err-price").textContent = errors.price;
  if (errors.image) document.getElementById("err-image").textContent = errors.image;

  if (Object.keys(errors).length > 0) {
    return;
  }

  data.quantity = Number(data.quantity);
  data.price = Number(data.price);

  const id = document.getElementById("plant-id").value;

  if (id !== "") {
    updatePlant(id, data);
  } else {
    addPlant(data);
  }

  dialog.close();
  refresh();
});

document.getElementById("liste-plantes").addEventListener("click", function (e) {
  const action = e.target.dataset.action;
  const id = e.target.dataset.id;

  if (action === "edit") {
    const plant = findById(id);
    form.reset();
    clearErrors();
    document.getElementById("dialog-title").textContent = "Modifier une plante";
    document.getElementById("plant-id").value = plant.id;
    document.getElementById("plant-name").value = plant.name;
    document.getElementById("plant-scientific").value = plant.scientificName || "";
    document.getElementById("plant-category").value = plant.category;
    document.getElementById("plant-exposition").value = plant.exposition;
    document.getElementById("plant-quantity").value = plant.quantity;
    document.getElementById("plant-price").value = plant.price;
    document.getElementById("plant-image").value = plant.image || "";
    dialog.showModal();
  }

  if (action === "delete") {
    if (confirm("Supprimer cette plante ?")) {
      deletePlant(id);
      refresh();
    }
  }
});

async function loadWeather(city) {
  if (city === "") {
    showWeatherError("Veuillez saisir une ville.");
    return;
  }
  showWeatherLoading();
  try {
    const weather = await fetchWeather(city);
    showWeatherResult(weather);
    setCity(weather.city);// pour garder derniere city cheche
  } catch (error) {
    showWeatherError(error.message);
  }
}

document.getElementById("btn-meteo").addEventListener("click", function () {
  loadWeather(cityInput.value.trim());
});

const firstCity = getCity() || "Rabat";
cityInput.value = firstCity;
loadWeather(firstCity);