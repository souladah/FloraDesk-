import { load } from "./plants.js";
import { setAll, getAll } from "./crud.js";
import { renderKPIs, renderList } from "./render.js";

async function initInventory() {
  document.getElementById("loader").classList.remove("hidden");
  document.getElementById("error-message").classList.add("hidden");
  document.getElementById("liste-plantes").innerHTML = "";
  try {
    const plants = await load();
    setAll(plants);
    renderKPIs(getAll());
    renderList(getAll());
  } catch (e) {
    document.getElementById("error-text").textContent = e.message;
    document.getElementById("error-message").classList.remove("hidden");
  } finally {
    document.getElementById("loader").classList.add("hidden");
  }
}

const dialog = document.getElementById("plant-dialog");
const form = document.getElementById("plant-form");

function openDialog() {
  form.reset();
  ["name", "scientific", "category", "exposition", "quantity", "price", "image"].forEach(f => {
    document.getElementById("err-" + f).textContent = "";
  });
  document.getElementById("dialog-title").textContent = "Ajouter une plante";
  document.getElementById("plant-id").value = "";
  dialog.showModal();
}

document.getElementById("btn-ajouter").addEventListener("click", () => openDialog());
document.getElementById("btn-cancel").addEventListener("click", () => dialog.close());
document.getElementById("btn-retry").addEventListener("click", initInventory);
initInventory();