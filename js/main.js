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

document.getElementById("btn-retry").addEventListener("click", initInventory);
initInventory();