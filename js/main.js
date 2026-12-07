import { load } from "./plants.js";
import { setAll, getAll, findById, addPlant, updatePlant, deletePlant } from "./crud.js";
import { renderKPIs, renderList } from "./render.js";
import { applyFilters } from "./filters.js";
import { validatePlant } from "./validation.js";
import { fetchWeather } from "./weather.js";
import { getCity, setCity } from "./storage.js";

const searchInput = document.getElementById("recherche-plante");
const categorySelect = document.getElementById("filtre-categorie");
const sortSelect = document.getElementById("tri-inventaire");
const cityInput = document.getElementById("ville-recherche");

const dialog = document.getElementById("plant-dialog");
const form = document.getElementById("plant-form");
const dialogTitle = document.getElementById("dialog-title");

const nameInput = document.getElementById("plant-name");
const scientificInput = document.getElementById("plant-scientific");
const categoryInput = document.getElementById("plant-category");
const expositionInput = document.getElementById("plant-exposition");
const quantityInput = document.getElementById("plant-quantity");
const priceInput = document.getElementById("plant-price");
const imageInput = document.getElementById("plant-image");

let editingId = "";

function refresh() {
  const allPlants = getAll();
  const filteredPlants = applyFilters(allPlants, searchInput.value, categorySelect.value, sortSelect.value);
  renderKPIs(allPlants);
  renderList(filteredPlants, allPlants.length);
}

async function initInventory() {
  const box = document.getElementById("etat");
  const retryBtn = document.getElementById("btn-retry");

  document.getElementById("etat-titre").textContent = "Chargement de l'inventaire...";
  document.getElementById("etat-texte").textContent = "";
  retryBtn.classList.add("hidden");
  box.classList.remove("hidden");

  try {
    const plants = await load();
    setAll(plants);
    refresh();
  } catch (e) {
    document.getElementById("etat-titre").textContent = "Impossible de charger l'inventaire";
    document.getElementById("etat-texte").textContent = e.message;
    retryBtn.classList.remove("hidden");
  }
}

function showErrors(errors) {
  document.querySelector('[data-error="name"]').textContent = errors.name || "";
  document.querySelector('[data-error="scientificName"]').textContent = errors.scientificName || "";
  document.querySelector('[data-error="category"]').textContent = errors.category || "";
  document.querySelector('[data-error="exposition"]').textContent = errors.exposition || "";
  document.querySelector('[data-error="quantity"]').textContent = errors.quantity || "";
  document.querySelector('[data-error="price"]').textContent = errors.price || "";
  document.querySelector('[data-error="image"]').textContent = errors.image || "";
}

function openPlantDialog(plant) {

  form.reset();
  showErrors({});
  

  if (plant) {
    editingId = plant.id;
    dialogTitle.textContent = "Modifier une plante";
    nameInput.value = plant.name;
    scientificInput.value = plant.scientificName || "";
    categoryInput.value = plant.category;
    expositionInput.value = plant.exposition;
    quantityInput.value = plant.quantity;
    priceInput.value = plant.price;
    imageInput.value = plant.image || "";
  }else{
       editingId = "";
       dialogTitle.textContent = "Ajouter une plante";
  }

  dialog.showModal();
}

searchInput.addEventListener("input", refresh);
categorySelect.addEventListener("change", refresh);
sortSelect.addEventListener("change", refresh);

document.getElementById("btn-retry").addEventListener("click", initInventory);

document.getElementById("btn-ajouter").addEventListener("click", function () {
  openPlantDialog(null);
});

document.getElementById("btn-cancel").addEventListener("click", function () {
  dialog.close();
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const data = {
    name: nameInput.value.trim(),
    scientificName: scientificInput.value.trim(),
    category: categoryInput.value,
    exposition: expositionInput.value,
    quantity: Number(quantityInput.value),
    price: Number(priceInput.value),
    image: imageInput.value.trim()
  };

  const errors = validatePlant(data);
  showErrors(errors);
  if (Object.keys(errors).length > 0) return;

  if (editingId === "") {
    addPlant(data);
  } else {
    updatePlant(editingId, data);
  }

  dialog.close();
  refresh();
});

document.getElementById("liste-plantes").addEventListener("click", function (e) {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;

  if (btn.dataset.action === "edit") {
    openPlantDialog(findById(btn.dataset.id));
  }

  if (btn.dataset.action === "delete" && confirm("Supprimer cette plante ?")) {
    deletePlant(btn.dataset.id);
    refresh();
  }
});

async function loadWeather(city) {
  const box = document.getElementById("meteo-status");

  if (city === "") {
    box.className = "mt-3 text-red-700";
    box.textContent = "Veuillez saisir une ville.";
    return;
  }

  box.className = "mt-3 text-gray-600";
  box.textContent = "Chargement de la météo...";

  try {
    const data = await fetchWeather(city);

    box.className = "mt-3 whitespace-pre-line";
    box.textContent =
      "Ville : " + data.city + (data.country ? " (" + data.country + ")" : "") + "\n" +
      "Température : " + data.temperature + " °C\n" +
      "Vent : " + data.wind + " km/h\n" +
      "Précipitations aujourd'hui : " + data.precipitation + " mm\n" +
      "Probabilité de pluie : " + data.probability + " %\n" +
      "Conseil : " + data.advice;

    setCity(data.city);
  } catch (error) {
    box.className = "mt-3 text-red-700";
    box.textContent = error.message;
  }
}

document.getElementById("meteo-form").addEventListener("submit", function (e) {
  e.preventDefault();
  loadWeather(cityInput.value.trim());
});

initInventory();
cityInput.value = getCity() || "Safi";
loadWeather(cityInput.value.trim());