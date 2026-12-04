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

function refresh() {
  const all = getAll();
  const shown = applyFilters(all, searchInput.value, categorySelect.value, sortSelect.value);
  renderKPIs(all);
  renderList(shown, all.length);
}

searchInput.addEventListener("input", refresh);
categorySelect.addEventListener("change", refresh);
sortSelect.addEventListener("change", refresh);

async function initInventory() {
  document.getElementById("loader").classList.remove("hidden");
  document.getElementById("error-message").classList.add("hidden");
  document.getElementById("liste-plantes").innerHTML = "";
  try {
    const plants = await load();
    setAll(plants);
    refresh();
  } catch (e) {
    document.getElementById("error-text").textContent = e.message;
    document.getElementById("error-message").classList.remove("hidden");
  } finally {
    document.getElementById("loader").classList.add("hidden");
  }
}

const dialog = document.getElementById("plant-dialog");
const form = document.getElementById("plant-form");

function clearErrors() {
  ["name", "scientific", "category", "exposition", "quantity", "price", "image"].forEach(f => {
    document.getElementById("err-" + f).textContent = "";
    document.getElementById("plant-" + f).removeAttribute("aria-invalid");
  });
}

function openDialog(plant = null) {
  form.reset();
  clearErrors();

  if (plant) {
    document.getElementById("dialog-title").textContent = "Modifier une plante";
    document.getElementById("plant-id").value = plant.id;
    document.getElementById("plant-name").value = plant.name;
    document.getElementById("plant-scientific").value = plant.scientificName || "";
    document.getElementById("plant-category").value = plant.category;
    document.getElementById("plant-exposition").value = plant.exposition;
    document.getElementById("plant-quantity").value = plant.quantity;
    document.getElementById("plant-price").value = plant.price;
    document.getElementById("plant-image").value = plant.image || "";
  } else {
    document.getElementById("dialog-title").textContent = "Ajouter une plante";
    document.getElementById("plant-id").value = "";
  }

  dialog.showModal();
}

document.getElementById("btn-ajouter").addEventListener("click", () => openDialog());
document.getElementById("btn-cancel").addEventListener("click", () => dialog.close());
document.getElementById("btn-retry").addEventListener("click", initInventory);

form.addEventListener("submit", e => {
  e.preventDefault();
  clearErrors();
  const data = {
    name: document.getElementById("plant-name").value.trim(),
    scientificName: document.getElementById("plant-scientific").value.trim(),
    category: document.getElementById("plant-category").value,
    exposition: document.getElementById("plant-exposition").value,
    quantity: document.getElementById("plant-quantity").value,
    price: document.getElementById("plant-price").value,
    image: document.getElementById("plant-image").value.trim(),
  };

  const errors = validatePlant(data);
  const entries = Object.entries(errors);

    if (entries.length) {
    entries.forEach(([f, msg]) => {
      const id = f === "scientificName" ? "scientific" : f;
      document.getElementById("err-" + id).textContent = msg;
      document.getElementById("plant-" + id).setAttribute("aria-invalid", "true");
    });
    const firstField = entries[0][0] === "scientificName" ? "scientific" : entries[0][0];
    document.getElementById("plant-" + firstField).focus();
    return;
  }

  const payload = { ...data, quantity: Number(data.quantity), price: Number(data.price) };
  const id = document.getElementById("plant-id").value;

  if (id) updatePlant(id, payload);
  else addPlant(payload);

  dialog.close();
  refresh();
});

document.getElementById("liste-plantes").addEventListener("click", e => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;

  const id = btn.dataset.id;

  if (btn.dataset.action === "edit") {
    openDialog(findById(id));
  } else if (btn.dataset.action === "delete") {
    const plant = findById(id);
    if (plant && confirm("Supprimer « " + plant.name + " » ?")) {
      deletePlant(id);
      refresh();
    }
  }
});

initInventory();

const cityInput = document.getElementById("ville-recherche");

async function loadWeather(city) {
  if (city === "") {
    showWeatherError("Veuillez saisir une ville.");
    return;
  }
  showWeatherLoading();
  try {
    const weather = await fetchWeather(city);
    showWeatherResult(weather);
    setCity(weather.city);
    cityInput.value = weather.city;
  } catch (error) {
    showWeatherError(error.message);
  }
}

document.getElementById("btn-meteo").addEventListener("click", () => {
  loadWeather(cityInput.value.trim());
});

cityInput.addEventListener("keydown", e => {
  if (e.key === "Enter") loadWeather(cityInput.value.trim());
});

const firstCity = getCity() || "Rabat";
cityInput.value = firstCity;
loadWeather(firstCity);