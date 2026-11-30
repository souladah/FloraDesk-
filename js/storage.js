export function getPlants(){
    return JSON.parse(localStorage.getItem("plants"))||[];
}
export function Setplants(value){
    return localStorage.setItem("plants",JSON.stringify(value));
}