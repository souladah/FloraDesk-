export function getPlants(){
    return JSON.parse(localStorage.getItem("plants"));
}
export function SetPlants(list){
    return localStorage.setItem("plants",JSON.stringify(list));
}


export function getCity() {
  return localStorage.getItem("city");
}

export function setCity(city) {
  localStorage.setItem("city", city);
}