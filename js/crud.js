import { setPlants } from "./storage.js";

let plants = [];

export function setAll(list) {
  plants = list;
}

export function getAll() {
  return plants;
}

export function findById(id) {
  return plants.find(p => p.id === id);
}

export function addPlant(data) {
  const newPlant = {
    id: "plt-" + Date.now(),   
    name: data.name,
    scientificName: data.scientificName,
    category: data.category,
    exposition: data.exposition,
    watering: "Modéré",        
    quantity: data.quantity,
    price: data.price,
    image: data.image
  };
  plants.push(newPlant);
  setPlants(plants);
}

export function updatePlant(id, data) {
  const plant = findById(id);
  if (!plant) return;
  plant.name = data.name;
  plant.scientificName = data.scientificName;
  plant.category = data.category;
  plant.exposition = data.exposition;
  plant.quantity = data.quantity;
  plant.price = data.price;
  plant.image = data.image;
  setPlants(plants);
}

export function deletePlant(id) {
  plants = plants.filter(p => p.id !== id);
  setPlants(plants);
}