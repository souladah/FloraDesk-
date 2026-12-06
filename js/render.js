export function renderKPIs(plants) {
   const inStock = plants.filter(p => Number(p.quantity) > 0);

  const categories = [];
  for (let i = 0; i < inStock.length; i++) {
    if (categories.indexOf(inStock[i].category) === -1) {
      categories.push(inStock[i].category);
    }
  }

  const nbrplantes=plants.length;
  const refs = categories.length;
  const qte = plants.reduce((s, p) => s + Number(p.quantity), 0);
  const val = plants.reduce((s, p) => s + Number(p.quantity) * Number(p.price), 0);
  document.getElementById("kpi-reference").textContent = refs;
  document.getElementById("kpi-quantite").textContent = qte;
  document.getElementById("kpi-valeur").textContent = val.toFixed(2) + " DH";
}

export function renderList(plants, total) {
  const list = document.getElementById("liste-plantes");
  const empty = document.getElementById("empty-state");
  list.innerHTML = "";
  if (!plants.length) {
    if (total === 0) {
      document.getElementById("empty-title").textContent = "L'inventaire est vide";
      document.getElementById("empty-text").textContent = "Ajoutez votre première plante avec le bouton « + Ajouter une plante ».";
    } else {
      document.getElementById("empty-title").textContent = "Aucun résultat";
      document.getElementById("empty-text").textContent = "Aucune plante ne correspond à votre recherche.";
    }
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");

  for (let i = 0; i < plants.length; i++) {
    const p = plants[i];
    const low = Number(p.quantity) <= 5;

    const card = document.createElement("article");
    card.className = "bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden";

    const media = document.createElement("div");
    media.className = "relative h-40 bg-gray-100";

    if (p.image) {
      const img = document.createElement("img");
      img.src = p.image;
      img.alt = p.name;
      img.className = "w-full h-full object-cover";
      media.appendChild(img);
    } else {
      const ph = document.createElement("div");
      ph.className = "flex items-center justify-center h-full text-gray-400 text-sm";
      ph.textContent = "🌱 Pas d'image";
      media.appendChild(ph);
    }

    if (low) {
      const badge = document.createElement("span");
      badge.className = "absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full";
      badge.textContent = "Stock critique";
      media.appendChild(badge);
    }

    const body = document.createElement("div");
    body.className = "p-4 space-y-2";

    const title = document.createElement("h3");
    title.className = "font-bold text-gray-900";
    title.textContent = p.name;

    const sci = document.createElement("p");
    sci.className = "text-xs italic text-gray-500";
    sci.textContent = p.scientificName || "-";

    const meta = document.createElement("p");
    meta.className = "text-xs text-gray-600";
    meta.textContent = p.category + " - " + p.exposition;

    const stats = document.createElement("div");
    stats.className = "flex justify-between text-sm pt-2 border-t border-gray-100";

    const stock = document.createElement("span");
    stock.className = low ? "text-red-600 font-bold" : "";
    stock.textContent = "Stock : " + p.quantity;

    const price = document.createElement("span");
    price.className = "text-green-700 font-bold";
    price.textContent = Number(p.price).toFixed(2) + " DH";

    stats.appendChild(stock);
    stats.appendChild(price);

    const actions = document.createElement("div");
    actions.className = "flex gap-2 pt-2";

    const editBtn = document.createElement("button");
    editBtn.dataset.action = "edit";
    editBtn.dataset.id = p.id;
    editBtn.className = "flex-1 p-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-100 cursor-pointer";
    editBtn.textContent = "Modifier";
    editBtn.setAttribute("aria-label", "Modifier " + p.name);
    const delBtn = document.createElement("button");
    delBtn.dataset.action = "delete";
    delBtn.dataset.id = p.id;
    delBtn.className = "flex-1 p-2 border border-red-300 text-red-600 rounded-lg text-sm hover:bg-red-50 cursor-pointer";
    delBtn.textContent = "Supprimer";
    delBtn.setAttribute("aria-label", "Supprimer " + p.name);
    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    body.appendChild(title);
    body.appendChild(sci);
    body.appendChild(meta);
    body.appendChild(stats);
    body.appendChild(actions);

    card.appendChild(media);
    card.appendChild(body);
    list.appendChild(card);
  }
}

export function showWeatherLoading() {
  document.getElementById("meteo-loader").classList.remove("hidden");
  document.getElementById("meteo-error").classList.add("hidden");
  document.getElementById("meteo-result").textContent = "";
}

export function showWeatherError(message) {
  document.getElementById("meteo-loader").classList.add("hidden");
  document.getElementById("meteo-result").textContent = "";
  document.getElementById("meteo-error").textContent = message;
  document.getElementById("meteo-error").classList.remove("hidden");
}

export function showWeatherResult(w) {
  document.getElementById("meteo-loader").classList.add("hidden");
  document.getElementById("meteo-error").classList.add("hidden");
  document.getElementById("meteo-result").textContent =
    "Ville : " + w.city + (w.country ? " (" + w.country + ")" : "") + "\n" +
    "Température : " + w.temperature + " °C\n" +
    "Vent : " + w.wind + " km/h\n" +
    "Précipitations aujourd'hui : " + w.precipitation + " mm\n" +
    "Probabilité de pluie : " + w.probability + " %\n" +
    "Conseil : " + w.advice;
}