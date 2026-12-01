import { Setplants , getPlants } from "./js/storage.js";
export async function load(){
   const saved=getPlants()
    if(saved !==null ) return saved ;
   try{
       const response=await fetch("./data/plants.json");
       if(!response.ok){
         throw new Error("il y a une erreur : "+response.status);
       }
       const data=await response.json();
        Setplants(data.plants);
       return data.plants;     
   }catch(error){
          console.error(error);
          throw error;
   }
}