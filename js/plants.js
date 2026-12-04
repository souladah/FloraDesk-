import { setPlants, getPlants } from "./storage.js";
export async function load(){
   const saved=getPlants()
    if(saved !==null ) return saved ;
   try {
     const response = await fetch("./data/plants.json");
     if (!response.ok) {
       throw new Error("Impossible de charger l'inventaire (code " + response.status + ").");
     }
     const data = await response.json();
     setPlants(data.plants);
     return data.plants;
   } catch (error) {
     console.error(error);
     if (error instanceof TypeError) {
       throw new Error("Erreur reseau : impossible de charger l'inventaire.");
     }
     throw error;
   }
}